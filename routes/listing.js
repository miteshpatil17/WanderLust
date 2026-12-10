const express = require("express");
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync.js");
const ExpressError = require("../utils/ExpressError.js");
const {listingSchema} = require("../schema.js");
const Listing = require("../models/listing.js");
const { isLoggedIn, isOwner, validateListing} = require("../middleware.js");
const multer  = require('multer')
const {storage} = require("../cloudConfig.js");
const upload = multer({storage});

const listingController = require("../controllers/listings.js");

//Index Route and Create Route
router.route("/")
.get(wrapAsync(listingController.index))
.post(isLoggedIn, upload.single('listing[image][url]'), validateListing, wrapAsync (listingController.createListing));
// .post(upload.single('listing[image][url]'), (req,res) => {
//   res.send(req.file)
// });

//New Route
router.get("/new", isLoggedIn, listingController.renderNewForm);

//Show Route, Update Route and Delete Route
router.route("/:id")
    .get(wrapAsync(listingController.showListing))
    .put(
        isLoggedIn,
        isOwner,
        upload.single("listing[image][url]"),
        validateListing,
        wrapAsync(listingController.updateListing)
    )
    .delete(
        isLoggedIn,
        isOwner,
        wrapAsync(listingController.destroyListing)
    );

//Edit Route
router.get("/:id/edit", isLoggedIn, isOwner, wrapAsync(listingController.renderEditForm));

module.exports = router;

//Index Route
// router.get("/", wrapAsync(listingController.index));

//Show Route
// router.get("/:id", wrapAsync(listingController.showListing));

//Create Route
// router.post("/", isLoggedIn, validateListing, wrapAsync (listingController.createListing));
  // if(!req.body.listing) {
  //   throw new ExpressError(400, "Send valid data for listing"); 
  // }
  // if(!newListing.title) {
  //   throw new ExpressError(400, "Title is missing");
  // }
  // if(!newListing.description) {
  //   throw new ExpressError(400, "Description is missing");
  // }
  // if(!newListing.location) {
  //   throw new ExpressError(400, "Location is missing");
  // }

//Update Route
// router.put("/:id", isLoggedIn, isOwner, validateListing, wrapAsync(listingController.updateListing));
  // if(!req.body.listing) {
  //   throw new ExpressError(400, "Send valid data for listing"); 
  // }

//Delete Route
// router.delete("/:id", isLoggedIn, isOwner, wrapAsync(listingController.destroyListing));

