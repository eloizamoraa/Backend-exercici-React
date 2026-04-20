import express from 'express';
import controller from '../controllers/Record';

const router = express.Router();

/**
 * @openapi
 * tags:
 *   - name: records
 *     description: Endpoints CRUD de registros
 *
 * components:
 *   schemas:
 *     Record:
 *       type: object
 *       properties:
 *         _id:
 *           type: string
 *           description: ObjectId de MongoDB
 *           example: "65f1c2a1b2c3d4e5f6789013"
 *         relatedEntityType:
 *           type: string
 *           example: "usuario"
 *         relatedEntityId:
 *           type: string
 *           example: "65f1c2a1b2c3d4e5f6789012"
 *         action:
 *           type: string
 *           enum: [CREATE, UPDATE, DELETE]
 *           example: "CREATE"
 *     RecordCreateUpdate:
 *       type: object
 *       required:
 *         - relatedEntityType
 *         - relatedEntityId
 *         - action
 *       properties:
 *         relatedEntityType:
 *           type: string
 *           example: "usuario"
 *         relatedEntityId:
 *           type: string
 *           example: "65f1c2a1b2c3d4e5f6789012"
 *         action:
 *           type: string
 *           enum: [CREATE, UPDATE, DELETE]
 *           example: "CREATE"
 */

/**
 * @openapi
 * /records:
 *   get:
 *     summary: Lista todos los registros
 *     tags: [Records]
 *     responses:
 *       200:
 *         description: Lista de registros
 *   post:
 *     summary: Crea un registro
 *     tags: [Records]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/RecordCreateUpdate'
 *     responses:
 *       201:
 *         description: Creado
 */
router.get('/', controller.getRecords);
router.post('/', controller.createRecord);

/**
 * @openapi
 * /records/{id}:
 *   get:
 *     summary: Obtiene un registro por ID
 *     tags: [Records]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ObjectId del registro
 *     responses:
 *       200:
 *         description: Registro encontrado
 *       404:
 *         description: Registro no encontrado
 */
router.get('/:id', controller.getRecord);

/**
 * @openapi
 * /records/{id}:
 *   put:
 *     summary: Actualiza un registro por ID
 *     tags: [Records]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ObjectId del registro
 *     responses:
 *       200:
 *         description: Registro actualizado
 *       404:
 *         description: Registro no encontrado
 */
router.put('/:id', controller.updateRecord);

/**
 * @openapi
 * /records/{id}:
 *   delete:
 *     summary: Elimina un registro por ID
 *     tags: [Records]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ObjectId del registro
 *     responses:
 *       200:
 *         description: Registro eliminado
 *       404:
 *         description: Registro no encontrado
 */
router.delete('/:id', controller.deleteRecord);

export default router;
