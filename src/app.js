import express, { json } from 'express'
import employeesRoutes from './routes/employees.routes.js'
import indexRoutes from './routes/index.routes.js';
import cors from "cors";
import { create, engine } from 'express-handlebars';
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express()

// Habilitar CORS para todos los orígenes
app.use(cors());

app.engine("handlebars", engine());

app.set("view engine", "handlebars")

app.set("views", path.join(__dirname, "views"));

app.get('/', (req, res) => {
    res.render('home');
});

// Archivos estáticos (frontend)
app.use(express.static(path.join(__dirname, 'public')));

app.use(express.json())


app.use(indexRoutes);
app.use('/api', employeesRoutes);

app.use((req,res,next)=> {
    res.status(404).json({
        message: 'endpoin not found'
    })
})

export default app;