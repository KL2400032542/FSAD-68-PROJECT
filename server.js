import http from 'node:http'
import { randomUUID } from 'node:crypto'
import { URL } from 'node:url'
import mysql from 'mysql2'

const PORT = Number(process.env.PORT) || 8081
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '1234567890',
  database: 'klu_workspace'
})

db.connect(err => {
  if (err) {
    console.log(err)
  } else {
    console.log('MySQL connected')
  }
})

const sendJson = (res, statusCode, payload) => {
  res.writeHead(statusCode, {
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET,POST,PUT,DELETE,OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
  })
  res.end(JSON.stringify(payload))
}

const notFound = res => sendJson(res, 404, { error: 'Not found' })

const readBody = req => new Promise((resolve, reject) => {
  let raw = ''
  req.on('data', chunk => {
    raw += chunk
  })
  req.on('end', () => {
    if (!raw) {
      resolve({})
      return
    }
    try {
      resolve(JSON.parse(raw))
    } catch (error) {
      reject(error)
    }
  })
  req.on('error', reject)
})

const withoutPassword = user => {
  if (!user) return null
  const { pw, ...safeUser } = user
  return safeUser
}

const publicCollection = items => items.map(item => withoutPassword(item) ?? item)

const parseId = pathname => pathname.split('/').filter(Boolean).at(-1)

const requireFields = (body, fields) => fields.every(field => String(body[field] ?? '').trim())

const server = http.createServer(async (req, res) => {
  if (!req.url) {
    notFound(res)
    return
  }

  if (req.method === 'OPTIONS') {
    sendJson(res, 204, {})
    return
  }

  const url = new URL(req.url, `http://${req.headers.host}`)
  const { pathname } = url

  try {
    if (req.method === 'GET' && pathname === '/api/health') {
      sendJson(res, 200, { ok: true })
      return
    }

    if (req.method === 'POST' && pathname === '/api/auth/login') {
      const body = await readBody(req)
      const user = db.users.find(item => item.un === body.un && item.pw === body.pw)

      if (!user) {
        sendJson(res, 401, { error: 'Invalid username or password.' })
        return
      }

      sendJson(res, 200, { user: withoutPassword(user) })
      return
    }

    if (req.method === 'POST' && pathname === '/api/auth/register') {
      const body = await readBody(req)

      if (!requireFields(body, ['name', 'un', 'email', 'pw', 'role'])) {
        sendJson(res, 400, { error: 'All fields are required.' })
        return
      }

      const usernameTaken = db.users.some(item => item.un === body.un)
      const emailTaken = db.users.some(item => item.email === body.email)

      if (usernameTaken) {
        sendJson(res, 409, { error: 'Username already exists.' })
        return
      }

      if (emailTaken) {
        sendJson(res, 409, { error: 'Email already exists.' })
        return
      }

      const user = {
        id: randomUUID(),
        name: body.name,
        un: body.un,
        email: body.email,
        role: body.role,
        pw: body.pw,
      }

      db.users.push(user)
      sendJson(res, 201, { user: withoutPassword(user) })
      return
    }

    if (req.method === 'GET' && pathname === '/api/companies') {
      sendJson(res, 200, db.companies)
      return
    }

    if (req.method === 'GET' && pathname === '/api/users') {
      db.query(
        'SELECT id,name,un,email,role FROM users',
        (err, result) => {
          if (err) {
            sendJson(res, 500, { error: err.message })
          } else {
            sendJson(res, 200, result)
          }
        }
      )
      return
    }

    if (req.method === 'POST' && pathname === '/api/users') {
      const body = await readBody(req)

      if (!requireFields(body, ['name', 'un', 'email', 'pw', 'role'])) {
        sendJson(res, 400, { error: 'Name, username, email, password, and role are required.' })
        return
      }

      const user = { id: randomUUID(), ...body }
      db.query(
        'INSERT INTO users (id,name,un,email,role,pw) VALUES (?,?,?,?,?,?)',
        [user.id, user.name, user.un, user.email, user.role, user.pw],
        (err) => {
          if (err) {
            sendJson(res, 500, { error: err.message })
          } else {
            sendJson(res, 201, withoutPassword(user))
          }
        }
      )
      return
    }

    if (req.method === 'PUT' && pathname.startsWith('/api/users/')) {
      const userId = parseId(pathname)
      const index = db.users.findIndex(item => item.id === userId)

      if (index === -1) {
        notFound(res)
        return
      }

      const body = await readBody(req)
      db.users[index] = {
        ...db.users[index],
        ...body,
        pw: body.pw || db.users[index].pw,
      }

      sendJson(res, 200, withoutPassword(db.users[index]))
      return
    }

    if (req.method === 'DELETE' && pathname.startsWith('/api/users/')) {
      const userId = parseId(pathname)
      const nextUsers = db.users.filter(item => item.id !== userId)
      db.users.splice(0, db.users.length, ...nextUsers)
      sendJson(res, 200, { ok: true })
      return
    }

    if (req.method === 'GET' && pathname === '/api/jobs') {
      db.query(
        'SELECT * FROM jobs',
        (err, result) => {
          if (err) {
            sendJson(res, 500, { error: err.message })
          } else {
            sendJson(res, 200, result)
          }
        }
      )
    
      return
    }

    if (req.method === 'POST' && pathname === '/api/jobs') {
      const body = await readBody(req)
      const job = { id: randomUUID(), ...body }
    
      db.query(
        'INSERT INTO jobs (id,title,co,pay,hrs,elig,desc1,status) VALUES (?,?,?,?,?,?,?,?)',
        [job.id, job.title, job.co, job.pay, job.hrs, job.elig, job.desc1, job.status],
        (err) => {
          if (err) {
            sendJson(res, 500, { error: err.message })
          } else {
            sendJson(res, 201, job)
          }
        }
      )
    
      return
    }

    if (req.method === 'PUT' && pathname.startsWith('/api/jobs/')) {
      const jobId = parseId(pathname)
      const index = db.jobs.findIndex(item => item.id === jobId)

      if (index === -1) {
        notFound(res)
        return
      }

      const body = await readBody(req)
      db.jobs[index] = { ...db.jobs[index], ...body }
      sendJson(res, 200, db.jobs[index])
      return
    }

    if (req.method === 'DELETE' && pathname.startsWith('/api/jobs/')) {
      const jobId = parseId(pathname)
      const nextJobs = db.jobs.filter(item => item.id !== jobId)
      db.jobs.splice(0, db.jobs.length, ...nextJobs)
      sendJson(res, 200, { ok: true })
      return
    }

    if (req.method === 'GET' && pathname === '/api/applications') {
      sendJson(res, 200, db.applications)
      return
    }

    if (req.method === 'POST' && pathname === '/api/applications') {
      const body = await readBody(req)
      const application = { id: randomUUID(), ...body }
      db.applications.push(application)
      sendJson(res, 201, application)
      return
    }

    if (req.method === 'PUT' && pathname.startsWith('/api/applications/')) {
      const applicationId = parseId(pathname)
      const index = db.applications.findIndex(item => item.id === applicationId)

      if (index === -1) {
        notFound(res)
        return
      }

      const body = await readBody(req)
      db.applications[index] = { ...db.applications[index], ...body }
      sendJson(res, 200, db.applications[index])
      return
    }

    if (req.method === 'GET' && pathname === '/api/work-hours') {
      sendJson(res, 200, db.workHours)
      return
    }

    if (req.method === 'POST' && pathname === '/api/work-hours') {
      const body = await readBody(req)
      const workLog = { id: randomUUID(), ...body }
      db.workHours.push(workLog)
      sendJson(res, 201, workLog)
      return
    }

    if (req.method === 'GET' && pathname === '/api/feedback') {
      db.query(
        'SELECT * FROM feedback',
        (err, result) => {
          if (err) {
            sendJson(res, 500, { error: err.message })
          } else {
            sendJson(res, 200, result)
          }
        }
      )
    
      return
    }

    if (req.method === 'POST' && pathname === '/api/feedback') {
      const body = await readBody(req)
      const feedback = { id: randomUUID(), ...body }
    
      db.query(
        'INSERT INTO feedback (id,from1,to1,job,rating,note) VALUES (?,?,?,?,?,?)',
        [feedback.id, feedback.from1, feedback.to1, feedback.job, feedback.rating, feedback.note],
        (err) => {
          if (err) {
            sendJson(res, 500, { error: err.message })
          } else {
            sendJson(res, 201, feedback)
          }
        }
      )
    
      return
    }

    notFound(res)
  } catch (error) {
    sendJson(res, 500, { error: error instanceof Error ? error.message : 'Unexpected server error' })
  }
})

server.listen(PORT, () => {
  console.log(`API server running on http://localhost:${PORT}`)
})
