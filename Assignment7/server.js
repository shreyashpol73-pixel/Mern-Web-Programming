const express = require('express')
const db = require('./db')
const dotenv = require('dotenv')
dotenv.config()
const app = express()
app.use(express.json())

// 1. Get all users
async function getAllUsers() {
    const [result] = await db.query(
        'SELECT user_id, name, email, phone, designation, role, status, created_at, updated_at FROM users'
    )
    return result
}

// 2. Get user by ID
async function getUserById(userId) {
    const [result] = await db.query(
        'SELECT * FROM users WHERE user_id = ?',
        [userId]
    )
    return result.length ? result[0] : null
}

// 3. Get user by email
async function getUserByEmail(email) {
    const [result] = await db.query(
        'SELECT * FROM users WHERE email = ?',
        [email]
    )
    return result.length ? result[0] : null
}

// 4. Create user
async function createUser(name, email, password, phone, designation, role) {
    const [result] = await db.query(
        `INSERT INTO users
        (name, email, password, phone, designation, role)
        VALUES (?, ?, ?, ?, ?, ?)`,
        [name, email, password, phone, designation, role]
    )
    return result.insertId
}

// 5. Update user
async function updateUser(userId, name, phone, designation) {
    const [result] = await db.query(
        `UPDATE users
        SET name = ?, phone = ?, designation = ?
        WHERE user_id = ?`,
        [name, phone, designation, userId]
    )
    return result.affectedRows
}

// 6. Update user status
async function updateUserStatus(userId, status) {
    const [result] = await db.query(
        'UPDATE users SET status = ? WHERE user_id = ?',
        [status, userId]
    )
    return result.affectedRows
}

// 7. Delete user
async function deleteUser(userId) {
    const [result] = await db.query(
        'DELETE FROM users WHERE user_id = ?',
        [userId]
    )
    return result.affectedRows
}


// ==========================================
// 2. COURSES MANAGEMENT
// ==========================================

// 1. Get all courses
async function getAllCourses() {
    const [result] = await db.query(
        'SELECT * FROM courses'
    )
    return result
}

// 2. Get course by ID
async function getCourseById(courseId) {
    const [result] = await db.query(
        'SELECT * FROM courses WHERE course_id = ?',
        [courseId]
    )
    return result.length ? result[0] : null
}

// 3. Create course
async function createCourse(courseName, description, startDate, endDate, totalPlannedHours) {
    const [result] = await db.query(
        `INSERT INTO courses
        (course_name, description, start_date, end_date, total_planned_hours, status)
        VALUES (?, ?, ?, ?, ?, 'upcoming')`,
        [courseName, description, startDate, endDate, totalPlannedHours]
    )
    return result.insertId
}

// 4. Update course
async function updateCourse(courseId, courseName, description, startDate, endDate, totalPlannedHours) {
    const [result] = await db.query(
        `UPDATE courses
        SET course_name = ?, description = ?, start_date = ?,
        end_date = ?, total_planned_hours = ?
        WHERE course_id = ?`,
        [courseName, description, startDate, endDate, totalPlannedHours, courseId]
    )
    return result.affectedRows
}

// 5. Update course status
async function updateCourseStatus(courseId, status) {
    const [result] = await db.query(
        'UPDATE courses SET status = ? WHERE course_id = ?',
        [status, courseId]
    )
    return result.affectedRows
}

// 6. Delete course
async function deleteCourse(courseId) {
    const [result] = await db.query(
        'DELETE FROM courses WHERE course_id = ?',
        [courseId]
    )
    return result.affectedRows
}

// 7. Get courses by status
async function getCoursesByStatus(status) {
    const [result] = await db.query(
        'SELECT * FROM courses WHERE status = ?',
        [status]
    )
    return result
}


// ==========================================
// 3. MODULES MANAGEMENT
// ==========================================

// 1. Get all modules
async function getAllModules() {
    const [result] = await db.query(
        'SELECT * FROM modules'
    )
    return result
}

// 2. Get module by ID
async function getModuleById(moduleId) {
    const [result] = await db.query(
        'SELECT * FROM modules WHERE module_id = ?',
        [moduleId]
    )
    return result.length ? result[0] : null
}

// 3. Get modules by course
async function getModulesByCourse(courseId) {
    const [result] = await db.query(
        'SELECT * FROM modules WHERE course_id = ?',
        [courseId]
    )
    return result
}

// 4. Create module
async function createModule(courseId, moduleName, description, plannedHours) {
    const [result] = await db.query(
        `INSERT INTO modules
        (course_id, module_name, description, planned_hours, status)
        VALUES (?, ?, ?, ?, 'upcoming')`,
        [courseId, moduleName, description, plannedHours]
    )
    return result.insertId
}

// 5. Update module
async function updateModule(moduleId, moduleName, description, plannedHours) {
    const [result] = await db.query(
        `UPDATE modules
        SET module_name = ?, description = ?, planned_hours = ?
        WHERE module_id = ?`,
        [moduleName, description, plannedHours, moduleId]
    )
    return result.affectedRows
}

// 6. Update module status
async function updateModuleStatus(moduleId, status) {
    const [result] = await db.query(
        'UPDATE modules SET status = ? WHERE module_id = ?',
        [status, moduleId]
    )
    return result.affectedRows
}

// 7. Delete module
async function deleteModule(moduleId) {
    const [result] = await db.query(
        'DELETE FROM modules WHERE module_id = ?',
        [moduleId]
    )
    return result.affectedRows
}


// ==========================================
// API ROUTES - USERS
// ==========================================

app.get('/users', async (req, res) => {
    try {
        res.json(await getAllUsers())
    } catch (err) {
        res.status(500).json({ error: err.message })
    }
})

app.get('/users/:userId', async (req, res) => {
    try {
        const result = await getUserById(req.params.userId)
        if (!result) {
            return res.status(404).json({ message: 'User not found' })
        }
        res.json(result)
    } catch (err) {
        res.status(500).json({ error: err.message })
    }
})

app.get('/users/email/:email', async (req, res) => {
    try {
        const result = await getUserByEmail(req.params.email)
        if (!result) {
            return res.status(404).json({ message: 'User not found' })
        }
        res.json(result)
    } catch (err) {
        res.status(500).json({ error: err.message })
    }
})

app.post('/users', async (req, res) => {
    try {
        const { name, email, password, phone, designation, role } = req.body
        const id = await createUser(name, email, password, phone, designation, role)
        res.status(201).json({ message: 'User created', userId: id })
    } catch (err) {
        res.status(500).json({ error: err.message })
    }
})

app.put('/users/:userId', async (req, res) => {
    try {
        const { name, phone, designation } = req.body
        const result = await updateUser(req.params.userId, name, phone, designation)
        res.json({ affectedRows: result })
    } catch (err) {
        res.status(500).json({ error: err.message })
    }
})

app.patch('/users/:userId/status', async (req, res) => {
    try {
        const { status } = req.body
        const result = await updateUserStatus(req.params.userId, status)
        res.json({ affectedRows: result })
    } catch (err) {
        res.status(500).json({ error: err.message })
    }
})

app.delete('/users/:userId', async (req, res) => {
    try {
        const result = await deleteUser(req.params.userId)
        res.json({ affectedRows: result })
    } catch (err) {
        res.status(500).json({ error: err.message })
    }
})


// ==========================================
// API ROUTES - COURSES
// ==========================================

app.get('/courses', async (req, res) => {
    try {
        res.json(await getAllCourses())
    } catch (err) {
        res.status(500).json({ error: err.message })
    }
})

app.get('/courses/status/:status', async (req, res) => {
    try {
        res.json(await getCoursesByStatus(req.params.status))
    } catch (err) {
        res.status(500).json({ error: err.message })
    }
})

app.get('/courses/:courseId', async (req, res) => {
    try {
        const result = await getCourseById(req.params.courseId)
        if (!result) {
            return res.status(404).json({ message: 'Course not found' })
        }
        res.json(result)
    } catch (err) {
        res.status(500).json({ error: err.message })
    }
})

app.post('/courses', async (req, res) => {
    try {
        const { courseName, description, startDate, endDate, totalPlannedHours } = req.body
        const id = await createCourse(courseName, description, startDate, endDate, totalPlannedHours)
        res.status(201).json({ message: 'Course created', courseId: id })
    } catch (err) {
        res.status(500).json({ error: err.message })
    }
})

app.put('/courses/:courseId', async (req, res) => {
    try {
        const { courseName, description, startDate, endDate, totalPlannedHours } = req.body
        const result = await updateCourse(
            req.params.courseId,
            courseName,
            description,
            startDate,
            endDate,
            totalPlannedHours
        )
        res.json({ affectedRows: result })
    } catch (err) {
        res.status(500).json({ error: err.message })
    }
})

app.patch('/courses/:courseId/status', async (req, res) => {
    try {
        const { status } = req.body
        const result = await updateCourseStatus(req.params.courseId, status)
        res.json({ affectedRows: result })
    } catch (err) {
        res.status(500).json({ error: err.message })
    }
})

app.delete('/courses/:courseId', async (req, res) => {
    try {
        const result = await deleteCourse(req.params.courseId)
        res.json({ affectedRows: result })
    } catch (err) {
        res.status(500).json({ error: err.message })
    }
})


// ==========================================
// API ROUTES - MODULES
// ==========================================

app.get('/modules', async (req, res) => {
    try {
        res.json(await getAllModules())
    } catch (err) {
        res.status(500).json({ error: err.message })
    }
})

app.get('/modules/course/:courseId', async (req, res) => {
    try {
        res.json(await getModulesByCourse(req.params.courseId))
    } catch (err) {
        res.status(500).json({ error: err.message })
    }
})

app.get('/modules/:moduleId', async (req, res) => {
    try {
        const result = await getModuleById(req.params.moduleId)
        if (!result) {
            return res.status(404).json({ message: 'Module not found' })
        }
        res.json(result)
    } catch (err) {
        res.status(500).json({ error: err.message })
    }
})

app.post('/modules', async (req, res) => {
    try {
        const { courseId, moduleName, description, plannedHours } = req.body
        const id = await createModule(courseId, moduleName, description, plannedHours)
        res.status(201).json({ message: 'Module created', moduleId: id })
    } catch (err) {
        res.status(500).json({ error: err.message })
    }
})

app.put('/modules/:moduleId', async (req, res) => {
    try {
        const { moduleName, description, plannedHours } = req.body
        const result = await updateModule(
            req.params.moduleId,
            moduleName,
            description,
            plannedHours
        )
        res.json({ affectedRows: result })
    } catch (err) {
        res.status(500).json({ error: err.message })
    }
})

app.patch('/modules/:moduleId/status', async (req, res) => {
    try {
        const { status } = req.body
        const result = await updateModuleStatus(req.params.moduleId, status)
        res.json({ affectedRows: result })
    } catch (err) {
        res.status(500).json({ error: err.message })
    }
})

app.delete('/modules/:moduleId', async (req, res) => {
    try {
        const result = await deleteModule(req.params.moduleId)
        res.json({ affectedRows: result })
    } catch (err) {
        res.status(500).json({ error: err.message })
    }
})


// ==========================================
// START SERVER
// ==========================================

const PORT = process.env.PORT || 3000

app.listen(PORT, () => {
    console.log(`Server started at port ${PORT}`)
})