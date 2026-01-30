const express = require('express');
const requirementController = require('../controllers/requirement.controller');
const auth = require('../middlewares/auth.middleware');
const { manufacturerOnly, supplierOnly, anyRole } = require('../middlewares/roleAuth.middleware');
const router = express.Router();

router
    .route('/')
    .get(auth(), anyRole, requirementController.getRequirements)
    .post(auth(), manufacturerOnly, requirementController.createRequirement);

router
    .route('/search')
    .get(auth(), anyRole, requirementController.searchRequirements);

router
    .route('/my-requirements')
    .get(auth(), manufacturerOnly, requirementController.getMyRequirements);

router
    .route('/available')
    .get(auth(), supplierOnly, requirementController.getAvailableRequirements);

router
    .route('/nearby')
    .get(auth(), anyRole, requirementController.getNearbyRequirements);

router
    .route('/:requirementId')
    .get(auth(), anyRole, requirementController.getRequirement)
    .patch(auth(), manufacturerOnly, requirementController.updateRequirement)
    .delete(auth(), manufacturerOnly, requirementController.deleteRequirement);

router
    .route('/:requirementId/close')
    .post(auth(), manufacturerOnly, requirementController.closeRequirement);

router
    .route('/:requirementId/respond')
    .post(auth(), supplierOnly, requirementController.respondToRequirement);

router
    .route('/:requirementId/responses/:responseId')
    .patch(auth(), manufacturerOnly, requirementController.updateResponse);

module.exports = router;