import { pool } from "../db.js"

export const getEmployees = async (req, res) => {
    try {
        const [rows] = await pool.query(`SELECT * FROM employees ORDER BY emp_no DESC LIMIT 10`)
        res.json(rows);

    } catch (error) {

        return res.status(500).json({
            message: 'Algo salio mal'
        })
        
    }
    
}

export const getEmployee = async (req, res) => {

    try {
        const [rows] = await pool.query(`SELECT * FROM employees WHERE emp_no = ?`, [req.params.emp_no])

    if(rows.length <= 0) return res.status(404).json({

        message: 'No se encontro el empleado'
    })
    res.json(rows[0]);

    } catch (error) {

        return res.status(500).json({
            message: 'Algo salio mal'
        })
        
    }
    
}


async function nextEmpNo() {
    try {
        
        const [[{ mx }]] = await pool.query('SELECT MAX(emp_no) AS mx FROM employees');
        return (mx || 0) + 1;

    } catch (error) {
        
        return res.status(500).json({
        message: 'Algo salio mal'
    })
    }

}

export const createEmployees = async (req, res) => {

    try {
        
        const { birth_date, first_name, last_name, gender, hire_date} = req.body
        const numEmp = await nextEmpNo();
        const [rows] = await pool.query(`INSERT INTO employees (emp_no, birth_date, first_name, last_name, gender, hire_date)
            VALUES (?, ?, ?, ?, ?, ?)`, [numEmp, birth_date, first_name, last_name, gender, hire_date])
        //res.send({
        //    emp_no: rows.insert
        //})
        //console.log(req.body)}
        res.send({rows})

    } catch (error) {

        return res.status(500).json({
        message: 'Algo salio mal'
        })
    }
}    

export const deleteEmployees = async (req, res) => {

    try {
        
        const [result] = await pool.query(`DELETE FROM employees WHERE emp_no = ?`, [req.params.emp_no])

        if (result.affectedRows <= 0) return res.status(404).json({
        message: 'No se encontro el empleado'
        })

        res.sendStatus(204);

    } catch (error) {

        return res.status(500).json({
        message: 'Algo salio mal'
        })
    }
        
}

export const updateEmployees = async (req, res) => {

    try {
        
        const numEmp = req.params.emp_no;
    const { birth_date, first_name, last_name, gender, hire_date} = req.body

    const [result] = await pool.query(`UPDATE employees 
        SET birth_date = IFNULL(?, birth_date),
            first_name = IFNULL(?, first_name),
            last_name  = IFNULL(?, last_name),
            gender     = IFNULL(?, gender),
            hire_date  = IFNULL(?, hire_date)
        WHERE emp_no = ?`,
        [birth_date, first_name, last_name, gender, hire_date, numEmp]
    );

    if (result.affectedRows === 0) return res.status(404).json({
        message: 'No se encontro el empleado'
    })

    const [rows] = await pool.query(`SELECT * FROM employees WHERE emp_no = ?`, [numEmp])

    res.json(rows[0]);

    } catch (error) {

        return res.status(500).json({
        message: 'Algo salio mal'
        })
    }
        
}
