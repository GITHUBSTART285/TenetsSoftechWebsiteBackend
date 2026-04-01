/**
 * @swagger
 * tags:
 *   name: Contact
 *   description: Contact API
 */

/**
 * @swagger
 * /api/contact:
 *   post:
 *     summary: Create contact
 *     tags: [Contact]
 *     requestBody:
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Contact'
 *     responses:
 *       201:
 *         $ref: '#/components/responses/Success'
 *       400:
 *         $ref: '#/components/responses/Error'
 */

/**
 * @swagger
 * /api/contact:
 *   get:
 *     summary: Get all contacts
 *     tags: [Contact]
 *     responses:
 *       200:
 *         $ref: '#/components/responses/Success'
 */

/**
 * @swagger
 * /api/contact/{id}:
 *   delete:
 *     summary: Delete contact
 *     tags: [Contact]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         $ref: '#/components/responses/Success'
 *       404:
 *         $ref: '#/components/responses/Error'
 */