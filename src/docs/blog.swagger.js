/**
 * @swagger
 * /api/blog/create:
 *   post:
 *     summary: Create a new blog
 *     tags: [Blog]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - title
 *               - description
 *               - image
 *             properties:
 *               title:
 *                 type: string
 *                 example: My First Blog
 *               description:
 *                 type: string
 *                 example: This is blog description
 *               image:
 *                 type: string
 *                 example: https://image-url.com/image.jpg
 *               author:
 *                 type: string
 *                 example: Hridesh
 *     responses:
 *       201:
 *         description: Blog created successfully
 */


/**
 * @swagger
 * /api/blog:
 *   get:
 *     summary: Get all blogs
 *     tags: [Blog]
 *     responses:
 *       200:
 *         description: List of blogs
 */

/**
 * @swagger
 * /api/blog/{id}:
 *   get:
 *     summary: Get single blog
 *     tags: [Blog]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Blog data
 */

/**
 * @swagger
 * /api/blog/{id}:
 *   put:
 *     summary: Update blog
 *     tags: [Blog]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               title:
 *                 type: string
 *               description:
 *                 type: string
 *               image:
 *                 type: string
 *               author:
 *                 type: string
 *     responses:
 *       200:
 *         description: Blog updated
 */

/**
 * @swagger
 * /api/blog/{id}:
 *   delete:
 *     summary: Delete blog
 *     tags: [Blog]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Blog deleted
 */