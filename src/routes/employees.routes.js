import { Router } from "express";
import { createEmployees, deleteEmployees, getEmployee, getEmployees, updateEmployees } from "../controllers/employees.controllers.js";

const router = Router()

router.get('/employees', getEmployees)

router.get('/employees/:emp_no', getEmployee)

router.post('/employees', createEmployees)

router.patch('/employees/:emp_no', updateEmployees)

router.delete('/employees/:emp_no', deleteEmployees)

export default router