import express from 'express';
import multer from 'multer';

import { requireAuth } from '../middleware/requireAuth.js';
import { createBusinessProfile, getMyBusinessProfile, updateBusinessProfile } from '../controllers/businessProfileController.js';

const businessProfileRouter = express.Router();

businessProfileRouter.use(requireAuth);


const upload = multer({
    storage: multer.memoryStorage(),
    limits: { fileSize: 1024 * 1024 },
});

// create
businessProfileRouter.post(
    "/",
    upload.fields([
        {name: "logoName", maxCount:1},
        {name: "stampName", maxCount:1},
        {name: "signatureNameMeta", maxCount:1},

    ]),
    createBusinessProfile
);

// to update
businessProfileRouter.put(
    "/:id",
    upload.fields([
        {name: "logoName", maxCount:1},
        {name: "stampName", maxCount:1},
        {name: "signatureNameMeta", maxCount:1},
    ]),
    updateBusinessProfile
);

businessProfileRouter.get("/me", getMyBusinessProfile);

export default businessProfileRouter;