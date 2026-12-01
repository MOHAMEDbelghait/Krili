/**
 * Krili — Translation dictionaries (en, fr, ar)
 * All visible interface text lives here. Components must never hardcode labels.
 */

export type Locale = "en" | "fr" | "ar";

export type TranslationKey =
  | "nav.home"
  | "nav.explore"
  | "nav.listings"
  | "nav.createListing"
  | "nav.dashboard"
  | "nav.ownerDashboard"
  | "nav.renterDashboard"
  | "nav.profile"
  | "nav.signIn"
  | "nav.signOut"
  | "nav.switchToRenter"
  | "nav.switchToOwner"
  | "nav.language"
  | "common.search"
  | "common.exploreItems"
  | "common.listAnItem"
  | "common.submit"
  | "common.cancel"
  | "common.save"
  | "common.edit"
  | "common.delete"
  | "back"
  | "close"
  | "loading"
  | "error"
  | "success"
  | "available"
  | "pending"
  | "accepted"
  | "rejected"
  | "featured"
  | "perDay"
  | "perDayFull"
  | "total"
  | "days"
  | "location"
  | "category"
  | "price"
  | "rating"
  | "reviews"
  | "owner"
  | "description"
  | "availability"
  | "rentalConditions"
  | "relatedListings"
  | "noResults"
  | "noResultsDescription"
  | "clearFilters"
  | "sortBy"
  | "sortFeatured"
  | "sortPriceLow"
  | "sortPriceHigh"
  | "city"
  | "cityPlaceholder"
  | "whatAreYouLookingFor"
  | "hero.headline"
  | "hero.subhead"
  | "hero.primaryCTA"
  | "hero.secondaryCTA"
  | "hero.highlight"
  | "hero.trust1.title"
  | "hero.trust1.desc"
  | "hero.trust2.title"
  | "hero.trust2.desc"
  | "hero.trust3.title"
  | "hero.trust3.desc"
  | "hero.visualAlt"
  | "categories.title"
  | "categories.subtitle"
  | "featured.title"
  | "featured.subtitle"
  | "howItWorks.title"
  | "howItWorks.subtitle"
  | "howItWorks.step1.title"
  | "howItWorks.step1.description"
  | "howItWorks.step2.title"
  | "howItWorks.step2.description"
  | "howItWorks.step3.title"
  | "howItWorks.step3.description"
  | "owner.title"
  | "owner.subhead"
  | "owner.cta"
  | "owner.mockCard.title"
  | "owner.mockCard.thisMonth"
  | "owner.mockCard.total"
  | "owner.item1.label"
  | "owner.item2.label"
  | "owner.item3.label"
  | "owner.item4.label"
  | "trust.title"
  | "trust.subhead"
  | "trust.item1.title"
  | "trust.item1.description"
  | "trust.item2.title"
  | "trust.item2.description"
  | "trust.item3.title"
  | "trust.item3.description"
  | "footer.tagline"
  | "footer.rights"
  | "footer.followUs"
  | "footer.contact"
  | "footer.legal"
  | "footer.social.facebook"
  | "footer.social.instagram"
  | "footer.social.x"
  | "footer.social.linkedIn"
  | "listing.details"
  | "listing.requestRental"
  | "listing.requestSent"
  | "listing.requestPending"
  | "listing.accepted"
  | "listing.rejected"
  | "listing.estimatedTotal"
  | "listing.selectDates"
  | "listing.checkAvailability"
  | "listing.availabilityCalendar"
  | "listing.ownerSince"
  | "listing.responseRate"
  | "dashboard.renter.welcome"
  | "dashboard.renter.activeRequests"
  | "dashboard.renter.pendingRequests"
  | "dashboard.renter.acceptedRentals"
  | "dashboard.renter.pastRentals"
  | "dashboard.owner.welcome"
  | "dashboard.owner.overview"
  | "dashboard.owner.activeListings"
  | "dashboard.owner.pendingRequests"
  | "dashboard.owner.acceptedRequests"
  | "dashboard.owner.earnings"
  | "dashboard.owner.simulated"
  | "dashboard.owner.incomingRequests"
  | "dashboard.owner.createListing"
  | "createListing.title"
  | "createListing.subhead"
  | "createListing.step1"
  | "createListing.step2"
  | "createListing.step3"
  | "createListing.step4"
  | "createListing.step5"
  | "createListing.step6"
  | "createListing.step7"
  | "createListing.step8"
  | "createListing.step9"
  | "createListing.publish"
  | "createListing.preview"
  | "auth.signInTitle"
  | "auth.signInSubhead"
  | "auth.renter"
  | "auth.owner"
  | "auth.demoHint"
  | "auth.signUpTitle"
  | "auth.signUpSubhead"
  | "auth.checkEmail"
  | "auth.invalidCredentials"
  | "auth.passwordMismatch"
  | "auth.genericError"
  | "auth.benefit1.title"
  | "auth.benefit1.desc"
  | "auth.benefit2.title"
  | "auth.benefit2.desc"
  | "auth.benefit3.title"
  | "auth.benefit3.desc"
  | "auth.terms.agree"
  | "auth.passwordHint"
  | "auth.showPassword"
  | "auth.errorEmailExists"
  | "auth.strength.weak"
  | "auth.strength.medium"
  | "auth.strength.strong"
  | "nav.signUp"
  | "category.photography"
  | "category.tools"
  | "category.events"
  | "category.camping"
  | "category.sports"
  | "category.electronics"
  | "category.music"
  | "category.party"
  | "category.empty.title"
  | "category.empty.desc"
  | "status.active"
  | "status.draft"
  | "status.sold"
  | "nav.myListings"
  | "nav.myRequests"
  | "nav.myRentals"
  | "sortRatedHigh"
  | "priceRange"
  | "minPrice"
  | "maxPrice"
  | "minDailyPrice"
  | "maxDailyPrice"
  | "completed"
  | "requestDetails"
  | "requestStatus"
  | "requestDate"
  | "rentalDates"
  | "estimatedPrice"
  | "noRentals"
  | "noRentalsDescription"
  | "startDate"
  | "endDate"
  | "rentalDuration"
  | "requestConfirmed"
  | "viewListing"
  | "common.all"
  | "common.viewAll"
  | "common.items"
  | "search.what"
  | "search.where"
  | "common.phone"
  | "common.email"
  | "common.name"
  | "common.password"
  | "common.confirmPassword"
  | "common.required"
  | "common.invalidEmail"
  | "common.tooShort"
  | "common.photos"
  | "common.addPhoto"
  | "common.dailyPrice"
  | "common.availability"
  | "common.rentalConditions"
  | "common.previewAndPublish"
  | "common.noListings"
  | "common.noListingsDescription"
  | "common.publishListing"
  | "common.viewListing"
  | "common.accept"
  | "common.reject"
  | "common.markCompleted"
  | "common.requests"
  | "common.rentals"
  | "common.earningsEstimate"
  | "common.simulatedEarnings"
  | "common.listAnItemSubhead"
  | "common.startEarning"
  | "footer.links.renters"
  | "footer.links.owners"
  | "footer.links.about"
  | "footer.links.help"
  | "footer.links.privacy"
  | "footer.links.terms"
  | "nav.cart"
  | "common.cart"
  | "common.checkout"
  | "common.emptyCart"
  | "common.continueShopping"
  | "common.myAccount"
  | "common.settings"
  | "common.helpCenter"
  | "common.signInToContinue"
  | "common.createAccount"
  | "common.or"
  | "common.alreadyHaveAccount"
  | "common.dontHaveAccount"
  | "common.optional"
  | "common.imageUrl"
  | "common.invalidUrl"
  | "common.invalidPrice"
  | "common.image"
  | "common.profilePhoto"
  | "upload.chooseImage"
  | "upload.replace"
  | "upload.fileTooLarge"
  | "upload.invalidType"
  | "upload.failed"
  | "upload.maxSize"
  | "common.listingCreated"
  | "common.createFailed"
  | "common.forgotPassword"
  | "common.resetPassword"
  | "common.resetPasswordLink"
  | "common.changeLanguage"
  | "common.selectLanguage"
  | "lang.english"
  | "lang.french"
  | "lang.arabic"
  | "common.apply"
  | "common.applying"
  | "common.remove"
  | "common.filters"
  | "common.activeFilters"
  | "common.showingResults"
  | "common.of"
  | "common.results"
  | "common.mapView"
  | "common.listView"
  | "common.saveListing"
  | "common.saved"
  | "common.share"
  | "common.messageOwner"
  | "common.reportListing"
  | "common.blockUser"
  | "common.verifiedOwner"
  | "common.identityVerified"
  | "common.responseTime"
  | "common.responseWithin"
  | "common.hour"
  | "common.hours"
  | "common.day"
  | "common.days"
  | "common.week"
  | "common.month"
  | "common.securityDeposit"
  | "common.deliveryAvailable"
  | "common.pickupOnly"
  | "common.condition"
  | "common.brandNew"
  | "common.likeNew"
  | "common.good"
  | "common.fair"
  | "common.poor"
  | "common.dimensions"
  | "common.weight"
  | "common.material"
  | "common.color"
  | "common.warranty"
  | "common.includes"
  | "common.requirements"
  | "common.ageRequirement"
  | "common.idRequired"
  | "common.depositRequired"
  | "common.cancellationPolicy"
  | "common.flexible"
  | "common.moderate"
  | "common.strict"
  | "common.fullRefund"
  | "common.partialRefund"
  | "common.noRefund"
  | "common.checkIn"
  | "common.checkOut"
  | "common.instantBook"
  | "common.requestToBook"
  | "common.hostCancellation"
  | "common.guestCancellation"
  | "common.extenuatingCircumstances"
  | "common.reviewTitle"
  | "common.reviewRating"
  | "common.writeReview"
  | "common.submitReview"
  | "common.reviewAdded"
  | "common.averageRating"
  | "common.basedOn"
  | "common.reviewsCount"
  | "common.noReviewsYet"
  | "common.beTheFirst"
  | "common.reviewer"
  | "common.verifiedReview"
  | "common.hostReview"
  | "common.guestReview"
  | "common.reviewResponse"
  | "common.responseFromHost"
  | "common.responseFromGuest"
  | "common.editReview"
  | "common.deleteReview"
  | "common.reportReview"
  | "common.markHelpful"
  | "common.helpful"
  | "common.notHelpful"
  | "common.reviewsSort"
  | "common.recent"
  | "common.highestRating"
  | "common.lowestRating"
  | "common.reviewsFilter"
  | "common.withRating"
  | "common.withPhotos"
  | "common.hostOnly"
  | "common.guestOnly"
  | "common.allReviews"
  | "common.pagination"
  | "common.previous"
  | "common.next"
  | "common.page"
  | "common.ofPage"
  | "common.showingPage"
  | "common.itemsPerPage"
  | "common.jumpToPage"
  | "common.goToPage"
  | "common.filterByRating"
  | "common.filterByDate"
  | "common.filterByHost"
  | "common.filterByGuest"
  | "common.clearAll"
  | "common.selectAll"
  | "common.selectNone"
  | "common.bulkAction"
  | "common.archive"
  | "common.republish"
  | "common.archived"
  | "common.renter"
  | "common.listingUpdated"
  | "common.allCategories"
  | "common.allCities"
  | "common.listing"
  | "listing.notFound"
  | "listing.notFoundDescription"
  | "listing.selectBothDates"
  | "listing.futureDates"
  | "listing.endAfterStart"
  | "listing.notAvailable"
  | "listing.cannotRentOwn"
  | "listing.requestFailed"
  | "request.notFound"
  | "request.notFoundDescription"
  | "footer.verifiedCommunity"
  | "footer.secureMessaging"
  | "hero.badge"
  | "common.restore"
  | "common.duplicate"
  | "common.export"
  | "common.import"
  | "common.print"
  | "common.download"
  | "common.upload"
  | "common.dragAndDrop"
  | "common.browseFiles"
  | "common.supportedFormats"
  | "common.maxFileSize"
  | "common.maxImages"
  | "common.imageUploaded"
  | "common.imageFailed"
  | "common.reorderImages"
  | "common.setCoverImage"
  | "common.removeImage"
  | "common.altText"
  | "common.imageDescription"
  | "common.imageTitle"
  | "common.caption"
  | "common.tags"
  | "common.addTag"
  | "common.tag"
  | "common.slug"
  | "common.metaTitle"
  | "common.metaDescription"
  | "common.seo"
  | "common.published"
  | "common.unpublished"
  | "common.scheduled"
  | "common.schedulePublish"
  | "common.publishDate"
  | "common.publishTime"
  | "common.timezone"
  | "common.utc"
  | "common.localTime"
  | "common.dateFormat"
  | "common.timeFormat"
  | "common.weekStarts"
  | "common.monday"
  | "common.sunday"
  | "common.firstDayOfWeek"
  | "common.calendarView"
  | "common.monthView"
  | "common.weekView"
  | "common.dayView"
  | "common.agendaView"
  | "common.today"
  | "common.currentMonth"
  | "common.previousMonth"
  | "common.nextMonth"
  | "common.previousYear"
  | "common.nextYear"
  | "common.selectDate"
  | "common.selectDates"
  | "common.selectedDates"
  | "common.dateRange"
  | "common.startDate"
  | "common.endDate"
  | "common.checkInDate"
  | "common.checkOutDate"
  | "common.nights"
  | "common.night"
  | "common.checkInTime"
  | "common.checkOutTime"
  | "common.flexibleDates"
  | "common.flexibleCheckIn"
  | "common.flexibleCheckOut"
  | "common.instantConfirm"
  | "common.requestConfirm"
  | "common.preApproval"
  | "common.preApproved"
  | "common.notPreApproved"
  | "common.specialRequest"
  | "common.addSpecialRequest"
  | "common.specialRequests"
  | "common.guestNotes"
  | "common.hostNotes"
  | "common.internalNotes"
  | "common.visibleToGuest"
  | "common.visibleToHost"
  | "common.private"
  | "common.public"
  | "common.onlyMe"
  | "common.followers"
  | "common.following"
  | "common.follow"
  | "common.unfollow"
  | "common.follower"
  | "common.followingCount"
  | "common.followersCount"
  | "common.profilePicture"
  | "common.coverPhoto"
  | "common.bio"
  | "common.website"
  | "common.instagram"
  | "common.facebook"
  | "common.twitter"
  | "common.linkedin"
  | "common.location"
  | "common.languages"
  | "common.spokenLanguages"
  | "common.aboutMe"
  | "common.myListingsCount"
  | "common.myReviewsCount"
  | "common.myRatingsCount"
  | "common.joined"
  | "common.memberSince"
  | "common.lastSeen"
  | "common.online"
  | "common.offline"
  | "common.away"
  | "common.busy"
  | "common.doNotDisturb"
  | "common.invisible"
  | "common.status"
  | "common.statusMessage"
  | "common.setStatus"
  | "common.statusOptions"
  | "common.notificationSettings"
  | "common.emailNotifications"
  | "common.pushNotifications"
  | "common.smsNotifications"
  | "common.marketingEmails"
  | "common.newsletter"
  | "common.promotions"
  | "common.updates"
  | "common.security"
  | "common.passwordChange"
  | "common.twoFactor"
  | "common.twoFactorAuth"
  | "common.recoveryCodes"
  | "common.trustedDevices"
  | "common.activeSessions"
  | "common.logoutAll"
  | "common.session"
  | "common.device"
  | "common.browser"
  | "common.ipAddress"
  | "common.locationAccess"
  | "common.lastActivity"
  | "common.privacySettings"
  | "common.profileVisibility"
  | "common.showEmail"
  | "common.showPhone"
  | "common.showLocation"
  | "common.showReviews"
  | "common.showRatings"
  | "common.showListings"
  | "common.dataDownload"
  | "common.dataDelete"
  | "common.accountDelete"
  | "common.deactivateAccount"
  | "common.deleteAccount"
  | "common.permanent"
  | "common.irreversible"
  | "common.confirmDelete"
  | "common.enterPassword"
  | "common.confirmAction"
  | "common.areYouSure"
  | "common.thisCannotBeUndone"
  | "common.contactSupport"
  | "common.supportEmail"
  | "common.supportPhone"
  | "common.supportHours"
  | "common.responseTimeSupport"
  | "common.helpArticles"
  | "common.faq"
  | "common.tutorials"
  | "common.contactForm"
  | "common.subject"
  | "common.message"
  | "common.attachFile"
  | "common.sendMessage"
  | "common.messageSent"
  | "common.messageFailed"
  | "common.conversation"
  | "common.conversations"
  | "common.newMessage"
  | "common.unread"
  | "common.read"
  | "common.archiveConversation"
  | "common.deleteConversation"
  | "common.blockContact"
  | "common.reportContact"
  | "common.markAsRead"
  | "common.markAsUnread"
  | "common.pinConversation"
  | "common.unpinConversation"
  | "common.muteConversation"
  | "common.unmuteConversation"
  | "common.notifications"
  | "common.notification"
  | "common.allNotifications"
  | "common.unreadNotifications"
  | "common.markAllAsRead"
  | "common.clearAllNotifications"
  | "common.notificationPreferences"
  | "common.newListingNotification"
  | "common.newRequestNotification"
  | "common.newMessageNotification"
  | "common.newReviewNotification"
  | "common.promotionalNotification"
  | "common.systemNotification"
  | "common.securityNotification"
  | "common.billingNotification"
  | "common.bookingNotification"
  | "common.paymentNotification"
  | "common.refundNotification"
  | "common.disputeNotification"
  | "common.reviewNotification"
  | "common.mentionNotification"
  | "common.tagNotification"
  | "common.followNotification"
  | "common.likeNotification"
  | "common.commentNotification"
  | "common.shareNotification"
  | "common.saveNotification"
  | "common.inviteNotification"
  | "common.referralNotification"
  | "common.rewardNotification"
  | "common.achievementNotification"
  | "common.badgeNotification"
  | "common.levelUpNotification"
  | "common.milestoneNotification"
  | "common.anniversaryNotification"
  | "common.birthdayNotification"
  | "common.holidayNotification"
  | "common.eventNotification"
  | "common.webinarNotification"
  | "common.meetingNotification"
  | "common.callNotification"
  | "common.videoNotification"
  | "common.audioNotification"
  | "common.screenShareNotification"
  | "common.fileTransferNotification"
  | "common.integrationNotification"
  | "common.apiNotification"
  | "common.webhookNotification"
  | "common.syncNotification"
  | "common.backupNotification"
  | "common.restoreNotification"
  | "common.exportNotification"
  | "common.importNotification"
  | "common.printNotification"
  | "common.downloadNotification"
  | "common.uploadNotification"
  | "common.processingNotification"
  | "common.completedNotification"
  | "common.failedNotification"
  | "common.cancelledNotification"
  | "common.pendingNotification"
  | "common.scheduledNotification"
  | "common.overdueNotification"
  | "common.upcomingNotification"
  | "common.pastNotification"
  | "common.futureNotification"
  | "common.recentNotification"
  | "common.popularNotification"
  | "common.trendingNotification"
  | "common.featuredNotification"
  | "common.recommendedNotification"
  | "common.suggestedNotification"
  | "common.personalizedNotification"
  | "common.customNotification"
  | "common.defaultNotification"
  | "common.systemNotification"
  | "common.alertNotification"
  | "common.warningNotification"
  | "common.errorNotification"
  | "common.infoNotification"
  | "common.successNotification"
  | "common.notificationSound"
  | "common.notificationVibration"
  | "common.notificationLED"
  | "common.notificationBadge"
  | "common.notificationBanner"
  | "common.notificationToast"
  | "common.notificationDrawer"
  | "common.notificationCenter"
  | "common.notificationInbox"
  | "common.notificationArchive"
  | "common.notificationTrash"
  | "common.notificationSpam"
  | "common.notificationPromotions"
  | "common.notificationSocial"
  | "common.notificationUpdates"
  | "common.notificationForums"
  | "common.notificationGroups"
  | "common.notificationChannels"
  | "common.notificationThreads"
  | "common.notificationMentions"
  | "common.notificationReplies"
  | "common.notificationReactions"
  | "common.notificationDirect"
  | "common.notificationMentions"
  | "common.notificationComments"
  | "common.notificationShares"
  | "common.notificationSaves"
  | "common.notificationLikes"
  | "common.notificationFollows"
  | "common.notificationInvites"
  | "common.notificationReferrals"
  | "common.notificationRewards"
  | "common.notificationAchievements"
  | "common.notificationBadges"
  | "common.notificationLevels"
  | "common.notificationMilestones"
  | "common.notificationAnniversaries"
  | "common.notificationBirthdays"
  | "common.notificationHolidays"
  | "common.notificationEvents"
  | "common.notificationWebinars"
  | "common.notificationMeetings"
  | "common.notificationCalls"
  | "common.notificationVideos"
  | "common.notificationAudios"
  | "common.notificationScreenShares"
  | "common.notificationFileTransfers"
  | "common.notificationIntegrations"
  | "common.notificationAPIs"
  | "common.notificationWebhooks"
  | "common.notificationSyncs"
  | "common.notificationBackups"
  | "common.notificationRestores"
  | "common.notificationExports"
  | "common.notificationImports"
  | "common.notificationPrints"
  | "common.notificationDownloads"
  | "common.notificationUploads"
  | "common.notificationProcessings"
  | "common.notificationCompletions"
  | "common.notificationFailures"
  | "common.notificationCancellations"
  | "common.notificationPendings"
  | "common.notificationSchedules"
  | "common.notificationOverdues"
  | "common.notificationUpcomings"
  | "common.notificationPasts"
  | "common.notificationFutures"
  | "common.notificationRecents"
  | "common.notificationPopulars"
  | "common.notificationTrendings"
  | "common.notificationFeatureds"
  | "common.notificationRecommendeds"
  | "common.notificationSuggesteds"
  | "common.notificationPersonals"
  | "common.notificationCustoms"
  | "common.notificationDefaults";

export type Translations = Partial<Record<TranslationKey, string>>;

const en: Translations = {
  "nav.home": "Home",
  "nav.explore": "Explore",
  "nav.listings": "Listings",
  "nav.createListing": "List an item",
  "nav.dashboard": "Renter dashboard",
  "nav.ownerDashboard": "Owner dashboard",
  "nav.renterDashboard": "Renter dashboard",
  "nav.profile": "Profile",
  "nav.signIn": "Sign in",
  "nav.signOut": "Sign out",
  "nav.switchToRenter": "Switch to renter",
  "nav.switchToOwner": "Switch to owner",
  "nav.language": "Language",
  "common.search": "Search",
  "common.exploreItems": "Explore items",
  "common.listAnItem": "List an item",
  "common.submit": "Submit",
  "common.cancel": "Cancel",
  "common.save": "Save",
  "common.edit": "Edit",
  "common.delete": "Delete",
  "back": "Back",
  "close": "Close",
  "loading": "Loading",
  "error": "Error",
  "success": "Success",
  "available": "Available",
  "pending": "Pending",
  "accepted": "Accepted",
  "rejected": "Rejected",
  "featured": "Featured",
  "perDay": "/ day",
  "perDayFull": "per day",
  "total": "Total",
  "days": "days",
  "location": "Location",
  "category": "Category",
  "price": "Price",
  "rating": "Rating",
  "reviews": "Reviews",
  "owner": "Owner",
  "description": "Description",
  "availability": "Availability",
  "rentalConditions": "Rental conditions",
  "relatedListings": "Related listings",
  "noResults": "No results found",
  "noResultsDescription": "Try adjusting your search or filters.",
  "clearFilters": "Clear filters",
  "sortBy": "Sort by",
  "sortFeatured": "Featured",
  "sortPriceLow": "Price: low to high",
  "sortPriceHigh": "Price: high to low",
  "city": "City",
  "cityPlaceholder": "City or neighborhood",
  "whatAreYouLookingFor": "What are you looking for?",
  "hero.headline": "Need something?",
  "hero.subhead": "Discover useful items around you and rent them directly from their owners.",
  "hero.primaryCTA": "Explore items",
  "hero.secondaryCTA": "List an item",
  "hero.highlight": "Rent it nearby.",
  "hero.trust1.title": "No online payment",
  "hero.trust1.desc": "Settle with the owner at pickup",
  "hero.trust2.title": "Prices upfront",
  "hero.trust2.desc": "Daily rate shown before you request",
  "hero.trust3.title": "Local owners",
  "hero.trust3.desc": "Rent from neighbors nearby",
  "hero.visualAlt": "Rentable items: drone, ladder, camera and speaker",
  "categories.title": "Popular categories",
  "categories.subtitle": "Browse items by category",
  "featured.title": "Featured listings",
  "featured.subtitle": "Handpicked items available near you",
  "howItWorks.title": "How Krili works",
  "howItWorks.subtitle": "Rent what you need, share what you own.",
  "howItWorks.step1.title": "Find an item",
  "howItWorks.step1.description": "Search cameras, tools and gear from owners in your city.",
  "howItWorks.step2.title": "Request your dates",
  "howItWorks.step2.description": "Send the owner your dates and agree on the details directly.",
  "howItWorks.step3.title": "Pay on pickup",
  "howItWorks.step3.description": "No online payment. Settle with the owner when you collect the item.",
  "owner.title": "Earn from what you own",
  "owner.subhead": "List your rarely used items and earn extra income from neighbors who need them.",
  "owner.cta": "List your first item",
  "owner.mockCard.title": "You earned",
  "owner.mockCard.thisMonth": "this month",
  "owner.mockCard.total": "Total",
  "owner.item1.label": "Drone",
  "owner.item2.label": "Ladder",
  "owner.item3.label": "Camera",
  "owner.item4.label": "Speaker",
  "trust.title": "Trust and safety",
  "trust.subhead": "Rent directly from owners nearby, with clear daily prices.",
  "trust.item1.title": "Pay the owner directly",
  "trust.item1.description": "Cash or carrier on pickup — Krili never holds your money.",
  "trust.item2.title": "Prices upfront",
  "trust.item2.description": "Every listing shows its daily rate before you send a request.",
  "trust.item3.title": "Neighbors, not strangers",
  "trust.item3.description": "Rent from owners in Algiers, Oran, Constantine and beyond.",
  "footer.tagline": "Rent what you need. Share what you own.",
  "footer.rights": "© 2026 Krili. All rights reserved.",
  "footer.followUs": "Follow us",
  "footer.contact": "Contact us",
  "footer.legal": "Legal",
  "footer.social.facebook": "Facebook",
  "footer.social.instagram": "Instagram",
  "footer.social.x": "X",
  "footer.social.linkedIn": "LinkedIn",
  "listing.details": "Listing details",
  "listing.requestRental": "Request rental",
  "listing.requestSent": "Request sent",
  "listing.requestPending": "Request pending",
  "listing.accepted": "Accepted",
  "listing.rejected": "Rejected",
  "listing.estimatedTotal": "Estimated total",
  "listing.selectDates": "Select dates",
  "listing.checkAvailability": "Check availability",
  "listing.availabilityCalendar": "Availability calendar",
  "listing.ownerSince": "Owner since",
  "listing.responseRate": "Response rate",
  "dashboard.renter.welcome": "Welcome back",
  "dashboard.renter.activeRequests": "Active requests",
  "dashboard.renter.pendingRequests": "Pending requests",
  "dashboard.renter.acceptedRentals": "Accepted rentals",
  "dashboard.renter.pastRentals": "Past rentals",
  "dashboard.owner.welcome": "Welcome back",
  "dashboard.owner.overview": "Overview",
  "dashboard.owner.activeListings": "Active listings",
  "dashboard.owner.pendingRequests": "Pending requests",
  "dashboard.owner.acceptedRequests": "Accepted requests",
  "dashboard.owner.earnings": "Simulated earnings",
  "dashboard.owner.simulated": "Demo only — not real transactions",
  "dashboard.owner.incomingRequests": "Incoming requests",
  "dashboard.owner.createListing": "Create listing",
  "createListing.title": "Create a listing",
  "createListing.subhead": "Share your item with neighbors who need it.",
  "createListing.step1": "Item title",
  "createListing.step2": "Description",
  "createListing.step3": "Category",
  "createListing.step4": "Photos",
  "createListing.step5": "Daily price",
  "createListing.step6": "City & location",
  "createListing.step7": "Availability",
  "createListing.step8": "Rental conditions",
  "createListing.step9": "Preview & publish",
  "createListing.publish": "Publish listing",
  "createListing.preview": "Preview",
  "auth.signInTitle": "Sign in to Krili",
  "auth.signInSubhead": "Welcome back. Sign in to continue.",
  "auth.renter": "Renter",
  "auth.owner": "Owner",
  "auth.demoHint": "Sign in to submit a rental request.",
  "auth.signUpTitle": "Create your account",
  "auth.signUpSubhead": "Join Krili to rent and share items in your neighborhood.",
  "auth.checkEmail": "Account created. Check your email to confirm your address, then sign in.",
  "auth.invalidCredentials": "Incorrect email or password.",
  "auth.passwordMismatch": "Passwords do not match.",
  "auth.genericError": "Something went wrong. Please try again.",
  "auth.benefit1.title": "Free to join",
  "auth.benefit1.desc": "Create an account and start renting in seconds.",
  "auth.benefit2.title": "Pay on pickup",
  "auth.benefit2.desc": "No online payment — settle with the owner at collection.",
  "auth.benefit3.title": "Earn from unused items",
  "auth.benefit3.desc": "List gear you rarely use and earn from neighbors.",
  "auth.terms.agree": "I agree to the <TermsLink></TermsLink> and <PrivacyLink></PrivacyLink>",
  "auth.passwordHint": "At least 6 characters",
  "auth.showPassword": "Show password",
  "auth.errorEmailExists": "An account with this email already exists. Try signing in instead.",
  "auth.strength.weak": "Weak",
  "auth.strength.medium": "Medium",
  "auth.strength.strong": "Strong",
  "nav.signUp": "Sign up",
  "category.photography": "Photography equipment",
  "category.tools": "Everyday tools & equipment",
  "category.events": "Event equipment",
  "category.camping": "Camping & outdoor",
  "category.sports": "Sports & leisure",
  "category.electronics": "Electronics",
  "category.music": "Musical instruments",
  "category.party": "Party supplies",
  "category.empty.title": "No items in this category",
  "category.empty.desc": "Check back later — new items are added regularly.",
  "status.active": "Active",
  "status.draft": "Draft",
  "status.sold": "Sold",
  "nav.myListings": "My listings",
  "nav.myRequests": "My requests",
  "nav.myRentals": "My Rentals",
  "sortRatedHigh": "Highest rated",
  "priceRange": "Price range",
  "minPrice": "Min",
  "maxPrice": "Max",
  "minDailyPrice": "Min daily price",
  "maxDailyPrice": "Max daily price",
  "completed": "Completed",
  "requestDetails": "Request Details",
  "requestStatus": "Status",
  "requestDate": "Requested on",
  "rentalDates": "Rental dates",
  "estimatedPrice": "Estimated price",
  "noRentals": "No rentals yet",
  "noRentalsDescription": "You haven't made any rental requests yet.",
  "startDate": "Start date",
  "endDate": "End date",
  "rentalDuration": "Duration",
  "requestConfirmed": "Rental request submitted successfully",
  "viewListing": "View listing",
  "common.all": "All",
  "common.viewAll": "View all",
  "common.items": "items",
  "search.what": "What",
  "search.where": "Where",
  "common.phone": "Phone",
  "common.email": "Email",
  "common.name": "Name",
  "common.password": "Password",
  "common.confirmPassword": "Confirm password",
  "common.required": "This field is required",
  "common.invalidEmail": "Please enter a valid email",
  "common.tooShort": "This value is too short",
  "common.photos": "Photos",
  "common.addPhoto": "Add photo",
  "common.dailyPrice": "Daily price",
  "common.rentalConditions": "Rental conditions",
  "common.previewAndPublish": "Preview & publish",
  "common.noListings": "No listings yet",
  "common.noListingsDescription": "You haven't created any listings. Get started by listing your first item.",
  "common.publishListing": "Publish listing",
  "common.viewListing": "View listing",
  "common.accept": "Accept",
  "common.reject": "Reject",
  "common.markCompleted": "Mark completed",
  "common.requests": "Requests",
  "common.rentals": "Rentals",
  "common.earningsEstimate": "Earnings estimate",
  "common.simulatedEarnings": "Simulated earnings",
  "common.listAnItemSubhead": "List your rarely used items and earn from neighbors.",
  "common.startEarning": "Start earning",
  "footer.links.renters": "For renters",
  "footer.links.owners": "For owners",
  "footer.links.about": "About Krili",
  "footer.links.help": "Help center",
  "footer.links.privacy": "Privacy policy",
  "footer.links.terms": "Terms of service",
  "nav.cart": "Cart",
  "common.cart": "Cart",
  "common.checkout": "Checkout",
  "common.emptyCart": "Your cart is empty",
  "common.continueShopping": "Continue shopping",
  "common.myAccount": "My account",
  "common.settings": "Settings",
  "common.helpCenter": "Help center",
  "common.signInToContinue": "Sign in to continue",
  "common.createAccount": "Create account",
  "common.or": "or",
  "common.alreadyHaveAccount": "Already have an account?",
  "common.dontHaveAccount": "Don't have an account?",
  "common.optional": "Optional",
  "common.imageUrl": "Image URL",
  "common.invalidUrl": "Enter a valid URL",
  "common.invalidPrice": "Enter a valid price",
  "common.image": "Image",
  "common.profilePhoto": "Profile photo",
  "upload.chooseImage": "Choose image",
  "upload.replace": "Replace",
  "upload.fileTooLarge": "File is too large",
  "upload.invalidType": "Only JPEG, PNG or WebP images are allowed",
  "upload.failed": "Upload failed. Please try again.",
  "upload.maxSize": "Max size",
  "common.listingCreated": "Listing published!",
  "common.createFailed": "Could not publish the listing. Please try again.",
  "common.forgotPassword": "Forgot password?",
  "common.resetPassword": "Reset password",
  "common.changeLanguage": "Change language",
  "common.selectLanguage": "Select language",
  "lang.english": "English",
  "lang.french": "Français",
  "lang.arabic": "العربية",
  "common.apply": "Apply",
  "common.applying": "Applying",
  "common.remove": "Remove",
  "common.filters": "Filters",
  "common.activeFilters": "Active filters",
  "common.showingResults": "Showing results",
  "common.of": "of",
  "common.results": "results",
  "common.mapView": "Map view",
  "common.listView": "List view",
  "common.saveListing": "Save listing",
  "common.saved": "Saved",
  "common.share": "Share",
  "common.messageOwner": "Message owner",
  "common.reportListing": "Report listing",
  "common.blockUser": "Block user",
  "common.verifiedOwner": "Verified owner",
  "common.identityVerified": "Identity verified",
  "common.responseTime": "Response time",
  "common.responseWithin": "Responds within",
  "common.hour": "hour",
  "common.hours": "hours",
  "common.day": "day",
  "common.days": "days",
  "common.week": "week",
  "common.month": "month",
  "common.securityDeposit": "Security deposit",
  "common.deliveryAvailable": "Delivery available",
  "common.pickupOnly": "Pickup only",
  "common.condition": "Condition",
  "common.brandNew": "Brand new",
  "common.likeNew": "Like new",
  "common.good": "Good",
  "common.fair": "Fair",
  "common.poor": "Poor",
  "common.dimensions": "Dimensions",
  "common.weight": "Weight",
  "common.material": "Material",
  "common.color": "Color",
  "common.warranty": "Warranty",
  "common.includes": "Includes",
  "common.requirements": "Requirements",
  "common.ageRequirement": "Age requirement",
  "common.idRequired": "ID required",
  "common.depositRequired": "Deposit required",
  "common.cancellationPolicy": "Cancellation policy",
  "common.flexible": "Flexible",
  "common.moderate": "Moderate",
  "common.strict": "Strict",
  "common.fullRefund": "Full refund",
  "common.partialRefund": "Partial refund",
  "common.noRefund": "No refund",
  "common.checkIn": "Check in",
  "common.checkOut": "Check out",
  "common.instantBook": "Instant book",
  "common.requestToBook": "Request to book",
  "common.hostCancellation": "Host cancellation",
  "common.guestCancellation": "Guest cancellation",
  "common.extenuatingCircumstances": "Extenuating circumstances",
  "common.reviewTitle": "Review title",
  "common.reviewRating": "Review rating",
  "common.writeReview": "Write a review",
  "common.submitReview": "Submit review",
  "common.reviewAdded": "Review added",
  "common.averageRating": "Average rating",
  "common.basedOn": "based on",
  "common.reviewsCount": "reviews",
  "common.noReviewsYet": "No reviews yet",
  "common.beTheFirst": "Be the first to review",
  "common.reviewer": "Reviewer",
  "common.verifiedReview": "Verified review",
  "common.hostReview": "Host review",
  "common.guestReview": "Guest review",
  "common.reviewResponse": "Review response",
  "common.responseFromHost": "Response from host",
  "common.responseFromGuest": "Response from guest",
  "common.editReview": "Edit review",
  "common.deleteReview": "Delete review",
  "common.reportReview": "Report review",
  "common.markHelpful": "Mark helpful",
  "common.helpful": "Helpful",
  "common.notHelpful": "Not helpful",
  "common.reviewsSort": "Sort reviews",
  "common.recent": "Recent",
  "common.highestRating": "Highest rating",
  "common.lowestRating": "Lowest rating",
  "common.reviewsFilter": "Filter reviews",
  "common.withRating": "With rating",
  "common.withPhotos": "With photos",
  "common.hostOnly": "Host only",
  "common.guestOnly": "Guest only",
  "common.allReviews": "All reviews",
  "common.pagination": "Pagination",
  "common.previous": "Previous",
  "common.next": "Next",
  "common.page": "Page",
  "common.ofPage": "of",
  "common.showingPage": "Showing page",
  "common.itemsPerPage": "Items per page",
  "common.jumpToPage": "Jump to page",
  "common.goToPage": "Go to page",
  "common.filterByRating": "Filter by rating",
  "common.filterByDate": "Filter by date",
  "common.filterByHost": "Filter by host",
  "common.filterByGuest": "Filter by guest",
  "common.clearAll": "Clear all",
  "common.selectAll": "Select all",
  "common.selectNone": "Select none",
  "common.bulkAction": "Bulk action",
  "common.archive": "Archive",
  "common.republish": "Republish",
  "common.archived": "Archived",
  "common.renter": "Renter",
  "common.listingUpdated": "Listing updated",
  "common.allCategories": "All categories",
  "common.allCities": "All cities",
  "common.listing": "Listing",
  "listing.notFound": "Listing not found",
  "listing.notFoundDescription": "The listing you are looking for does not exist.",
  "listing.selectBothDates": "Please select both start and end dates",
  "listing.futureDates": "Please select future dates",
  "listing.endAfterStart": "End date must be after start date",
  "listing.notAvailable": "This item is not available for rental",
  "listing.cannotRentOwn": "You cannot request your own listing",
  "listing.requestFailed": "Failed to submit request. Please try again.",
  "request.notFound": "Request not found",
  "request.notFoundDescription": "The rental request you are looking for does not exist.",
  "footer.verifiedCommunity": "Verified community",
  "footer.secureMessaging": "Secure messaging",
  "hero.badge": "Available in English, Français & العربية",
  "common.restore": "Restore",
  "common.duplicate": "Duplicate",
  "common.export": "Export",
  "common.import": "Import",
  "common.print": "Print",
  "common.download": "Download",
  "common.upload": "Upload",
  "common.dragAndDrop": "Drag and drop",
  "common.browseFiles": "Browse files",
  "common.supportedFormats": "Supported formats",
  "common.maxFileSize": "Max file size",
  "common.maxImages": "Max images",
  "common.imageUploaded": "Image uploaded",
  "common.imageFailed": "Image upload failed",
  "common.reorderImages": "Reorder images",
  "common.setCoverImage": "Set cover image",
  "common.removeImage": "Remove image",
  "common.altText": "Alt text",
  "common.imageDescription": "Image description",
  "common.imageTitle": "Image title",
  "common.caption": "Caption",
  "common.tags": "Tags",
  "common.addTag": "Add tag",
  "common.tag": "Tag",
  "common.slug": "Slug",
  "common.metaTitle": "Meta title",
  "common.metaDescription": "Meta description",
  "common.seo": "SEO",
  "common.published": "Published",
  "common.unpublished": "Unpublished",
  "common.scheduled": "Scheduled",
  "common.schedulePublish": "Schedule publish",
  "common.publishDate": "Publish date",
  "common.publishTime": "Publish time",
  "common.timezone": "Timezone",
  "common.utc": "UTC",
  "common.localTime": "Local time",
  "common.dateFormat": "Date format",
  "common.timeFormat": "Time format",
  "common.weekStarts": "Week starts on",
  "common.monday": "Monday",
  "common.sunday": "Sunday",
  "common.firstDayOfWeek": "First day of week",
  "common.calendarView": "Calendar view",
  "common.monthView": "Month view",
  "common.weekView": "Week view",
  "common.dayView": "Day view",
  "common.agendaView": "Agenda view",
  "common.today": "Today",
  "common.currentMonth": "Current month",
  "common.previousMonth": "Previous month",
  "common.nextMonth": "Next month",
  "common.previousYear": "Previous year",
  "common.nextYear": "Next year",
  "common.selectDate": "Select date",
  "common.selectDates": "Select dates",
  "common.selectedDates": "Selected dates",
  "common.dateRange": "Date range",
  "common.startDate": "Start date",
  "common.endDate": "End date",
  "common.checkInDate": "Check-in date",
  "common.checkOutDate": "Check-out date",
  "common.nights": "nights",
  "common.night": "night",
  "common.checkInTime": "Check-in time",
  "common.checkOutTime": "Check-out time",
  "common.flexibleDates": "Flexible dates",
  "common.flexibleCheckIn": "Flexible check-in",
  "common.flexibleCheckOut": "Flexible check-out",
  "common.instantConfirm": "Instant confirm",
  "common.requestConfirm": "Request confirm",
  "common.preApproval": "Pre-approval",
  "common.preApproved": "Pre-approved",
  "common.notPreApproved": "Not pre-approved",
  "common.specialRequest": "Special request",
  "common.addSpecialRequest": "Add special request",
  "common.specialRequests": "Special requests",
  "common.guestNotes": "Guest notes",
  "common.hostNotes": "Host notes",
  "common.internalNotes": "Internal notes",
  "common.visibleToGuest": "Visible to guest",
  "common.visibleToHost": "Visible to host",
  "common.private": "Private",
  "common.public": "Public",
  "common.onlyMe": "Only me",
  "common.followers": "Followers",
  "common.following": "Following",
  "common.follow": "Follow",
  "common.unfollow": "Unfollow",
  "common.follower": "Follower",
  "common.followingCount": "Following",
  "common.followersCount": "Followers",
  "common.profilePicture": "Profile picture",
  "common.coverPhoto": "Cover photo",
  "common.bio": "Bio",
  "common.website": "Website",
  "common.instagram": "Instagram",
  "common.facebook": "Facebook",
  "common.twitter": "Twitter",
  "common.linkedin": "LinkedIn",
  "common.languages": "Languages",
  "common.spokenLanguages": "Spoken languages",
  "common.aboutMe": "About me",
  "common.myListingsCount": "My listings",
  "common.myReviewsCount": "My reviews",
  "common.myRatingsCount": "My ratings",
  "common.joined": "Joined",
  "common.memberSince": "Member since",
  "common.lastSeen": "Last seen",
  "common.online": "Online",
  "common.offline": "Offline",
  "common.away": "Away",
  "common.busy": "Busy",
  "common.doNotDisturb": "Do not disturb",
  "common.invisible": "Invisible",
  "common.status": "Status",
  "common.statusMessage": "Status message",
  "common.setStatus": "Set status",
  "common.statusOptions": "Status options",
  "common.notificationSettings": "Notification settings",
  "common.emailNotifications": "Email notifications",
  "common.pushNotifications": "Push notifications",
  "common.smsNotifications": "SMS notifications",
  "common.marketingEmails": "Marketing emails",
  "common.newsletter": "Newsletter",
  "common.promotions": "Promotions",
  "common.updates": "Updates",
  "common.security": "Security",
  "common.passwordChange": "Password change",
  "common.twoFactor": "Two-factor authentication",
  "common.twoFactorAuth": "Two-factor auth",
  "common.recoveryCodes": "Recovery codes",
  "common.trustedDevices": "Trusted devices",
  "common.activeSessions": "Active sessions",
  "common.logoutAll": "Log out of all",
  "common.session": "Session",
  "common.device": "Device",
  "common.browser": "Browser",
  "common.ipAddress": "IP address",
  "common.locationAccess": "Location access",
  "common.lastActivity": "Last activity",
  "common.privacySettings": "Privacy settings",
  "common.profileVisibility": "Profile visibility",
  "common.showEmail": "Show email",
  "common.showPhone": "Show phone",
  "common.showLocation": "Show location",
  "common.showReviews": "Show reviews",
  "common.showRatings": "Show ratings",
  "common.showListings": "Show listings",
  "common.dataDownload": "Download data",
  "common.dataDelete": "Delete data",
  "common.accountDelete": "Delete account",
  "common.deactivateAccount": "Deactivate account",
  "common.deleteAccount": "Delete account",
  "common.permanent": "Permanent",
  "common.irreversible": "Irreversible",
  "common.confirmDelete": "Confirm delete",
  "common.enterPassword": "Enter password",
  "common.confirmAction": "Confirm action",
  "common.areYouSure": "Are you sure?",
  "common.thisCannotBeUndone": "This cannot be undone",
  "common.contactSupport": "Contact support",
  "common.supportEmail": "Support email",
  "common.supportPhone": "Support phone",
  "common.supportHours": "Support hours",
  "common.responseTimeSupport": "Response time",
  "common.helpArticles": "Help articles",
  "common.faq": "FAQ",
  "common.tutorials": "Tutorials",
  "common.contactForm": "Contact form",
  "common.subject": "Subject",
  "common.message": "Message",
  "common.attachFile": "Attach file",
  "common.sendMessage": "Send message",
  "common.messageSent": "Message sent",
  "common.messageFailed": "Message failed",
  "common.conversation": "Conversation",
  "common.conversations": "Conversations",
  "common.newMessage": "New message",
  "common.unread": "Unread",
  "common.read": "Read",
  "common.archiveConversation": "Archive conversation",
  "common.deleteConversation": "Delete conversation",
  "common.blockContact": "Block contact",
  "common.reportContact": "Report contact",
  "common.markAsRead": "Mark as read",
  "common.markAsUnread": "Mark as unread",
  "common.pinConversation": "Pin conversation",
  "common.unpinConversation": "Unpin conversation",
  "common.muteConversation": "Mute conversation",
  "common.unmuteConversation": "Unmute conversation",
  "common.notifications": "Notifications",
  "common.notification": "Notification",
  "common.allNotifications": "All notifications",
  "common.unreadNotifications": "Unread notifications",
  "common.markAllAsRead": "Mark all as read",
  "common.clearAllNotifications": "Clear all notifications",
  "common.notificationPreferences": "Notification preferences",
  "common.newListingNotification": "New listing",
  "common.newRequestNotification": "New request",
  "common.newMessageNotification": "New message",
  "common.newReviewNotification": "New review",
  "common.promotionalNotification": "Promotional",
  "common.systemNotification": "System",
  "common.securityNotification": "Security",
  "common.billingNotification": "Billing",
  "common.bookingNotification": "Booking",
  "common.paymentNotification": "Payment",
  "common.refundNotification": "Refund",
  "common.disputeNotification": "Dispute",
  "common.reviewNotification": "Review",
  "common.mentionNotification": "Mention",
  "common.tagNotification": "Tag",
  "common.followNotification": "Follow",
  "common.likeNotification": "Like",
  "common.commentNotification": "Comment",
  "common.shareNotification": "Share",
  "common.saveNotification": "Save",
  "common.inviteNotification": "Invite",
  "common.referralNotification": "Referral",
  "common.rewardNotification": "Reward",
  "common.achievementNotification": "Achievement",
  "common.badgeNotification": "Badge",
  "common.levelUpNotification": "Level up",
  "common.milestoneNotification": "Milestone",
  "common.anniversaryNotification": "Anniversary",
  "common.birthdayNotification": "Birthday",
  "common.holidayNotification": "Holiday",
  "common.eventNotification": "Event",
  "common.webinarNotification": "Webinar",
  "common.meetingNotification": "Meeting",
  "common.callNotification": "Call",
  "common.videoNotification": "Video",
  "common.audioNotification": "Audio",
  "common.screenShareNotification": "Screen share",
  "common.fileTransferNotification": "File transfer",
  "common.integrationNotification": "Integration",
  "common.apiNotification": "API",
  "common.webhookNotification": "Webhook",
  "common.syncNotification": "Sync",
  "common.backupNotification": "Backup",
  "common.restoreNotification": "Restore",
  "common.exportNotification": "Export",
  "common.importNotification": "Import",
  "common.printNotification": "Print",
  "common.downloadNotification": "Download",
  "common.uploadNotification": "Upload",
  "common.processingNotification": "Processing",
  "common.completedNotification": "Completed",
  "common.failedNotification": "Failed",
  "common.cancelledNotification": "Cancelled",
  "common.pendingNotification": "Pending",
  "common.scheduledNotification": "Scheduled",
  "common.overdueNotification": "Overdue",
  "common.upcomingNotification": "Upcoming",
  "common.pastNotification": "Past",
  "common.futureNotification": "Future",
  "common.recentNotification": "Recent",
  "common.popularNotification": "Popular",
  "common.trendingNotification": "Trending",
  "common.featuredNotification": "Featured",
  "common.recommendedNotification": "Recommended",
  "common.suggestedNotification": "Suggested",
  "common.personalizedNotification": "Personalized",
  "common.customNotification": "Custom",
  "common.defaultNotification": "Default",
  "common.alertNotification": "Alert",
  "common.warningNotification": "Warning",
  "common.errorNotification": "Error",
  "common.infoNotification": "Info",
  "common.successNotification": "Success",
  "common.notificationSound": "Notification sound",
  "common.notificationVibration": "Vibration",
  "common.notificationLED": "LED",
  "common.notificationBadge": "Badge",
  "common.notificationBanner": "Banner",
  "common.notificationToast": "Toast",
  "common.notificationDrawer": "Drawer",
  "common.notificationCenter": "Center",
  "common.notificationInbox": "Inbox",
  "common.notificationArchive": "Archive",
  "common.notificationTrash": "Trash",
  "common.notificationSpam": "Spam",
  "common.notificationPromotions": "Promotions",
  "common.notificationSocial": "Social",
  "common.notificationUpdates": "Updates",
  "common.notificationForums": "Forums",
  "common.notificationGroups": "Groups",
  "common.notificationChannels": "Channels",
  "common.notificationThreads": "Threads",
  "common.notificationMentions": "Mentions",
  "common.notificationReplies": "Replies",
  "common.notificationReactions": "Reactions",
  "common.notificationDirect": "Direct",
  "common.notificationComments": "Comments",
  "common.notificationShares": "Shares",
  "common.notificationSaves": "Saves",
  "common.notificationLikes": "Likes",
  "common.notificationFollows": "Follows",
  "common.notificationInvites": "Invites",
  "common.notificationReferrals": "Referrals",
  "common.notificationRewards": "Rewards",
  "common.notificationAchievements": "Achievements",
  "common.notificationBadges": "Badges",
  "common.notificationLevels": "Levels",
  "common.notificationMilestones": "Milestones",
  "common.notificationAnniversaries": "Anniversaries",
  "common.notificationBirthdays": "Birthdays",
  "common.notificationHolidays": "Holidays",
};

const fr: Translations = {
  "nav.home": "Accueil",
  "nav.explore": "Explorer",
  "nav.listings": "Annonces",
  "nav.createListing": "Publier un objet",
  "nav.dashboard": "Tableau de bord locataire",
  "nav.ownerDashboard": "Tableau de bord propriétaire",
  "nav.renterDashboard": "Tableau de bord locataire",
  "nav.profile": "Profil",
  "nav.signIn": "Se connecter",
  "nav.signOut": "Déconnexion",
  "nav.switchToRenter": "Passer en locataire",
  "nav.switchToOwner": "Passer en propriétaire",
  "nav.language": "Langue",
  "common.search": "Rechercher",
  "common.exploreItems": "Explorer les objets",
  "common.listAnItem": "Publier un objet",
  "common.submit": "Soumettre",
  "common.cancel": "Annuler",
  "common.save": "Enregistrer",
  "common.edit": "Modifier",
  "common.delete": "Supprimer",
  "back": "Retour",
  "close": "Fermer",
  "loading": "Chargement",
  "error": "Erreur",
  "success": "Succès",
  "available": "Disponible",
  "pending": "En attente",
  "accepted": "Accepté",
  "rejected": "Rejeté",
  "featured": "À la une",
  "perDay": "/ jour",
  "perDayFull": "par jour",
  "total": "Total",
  "days": "jours",
  "location": "Lieu",
  "category": "Catégorie",
  "price": "Prix",
  "rating": "Note",
  "reviews": "Avis",
  "owner": "Propriétaire",
  "description": "Description",
  "availability": "Disponibilité",
  "rentalConditions": "Conditions de location",
  "relatedListings": "Annonces similaires",
  "noResults": "Aucun résultat",
  "noResultsDescription": "Essayez d'ajuster votre recherche ou vos filtres.",
  "clearFilters": "Effacer les filtres",
  "sortBy": "Trier par",
  "sortFeatured": "À la une",
  "sortPriceLow": "Prix : croissant",
  "sortPriceHigh": "Prix : décroissant",
  "city": "Ville",
  "cityPlaceholder": "Ville ou quartier",
  "whatAreYouLookingFor": "Que recherchez-vous ?",
  "hero.headline": "Besoin de quelque chose ? Louez-le près de chez vous.",
  "hero.subhead": "Découvrez des objets utiles autour de vous et louez-les directement auprès de leurs propriétaires.",
  "hero.primaryCTA": "Explorer les objets",
  "hero.secondaryCTA": "Publier un objet",
  "hero.highlight": "Louez-le près de chez vous.",
  "hero.trust1.title": "Aucun paiement en ligne",
  "hero.trust1.desc": "Réglez avec le propriétaire lors du retrait",
  "hero.trust2.title": "Prix affichés",
  "hero.trust2.desc": "Le tarif journalier s'affiche avant votre demande",
  "hero.trust3.title": "Propriétaires locaux",
  "hero.trust3.desc": "Louez auprès de voisins près de chez vous",
  "hero.visualAlt": "Objets à louer : drone, échelle, appareil photo et enceinte",
  "categories.title": "Catégories populaires",
  "categories.subtitle": "Parcourir les objets par catégorie",
  "featured.title": "Annonces à la une",
  "featured.subtitle": "Objets sélectionnés disponibles près de chez vous",
  "howItWorks.title": "Comment fonctionne Krili",
  "howItWorks.subtitle": "Louez ce dont vous avez besoin, partagez ce que vous possédez.",
  "howItWorks.step1.title": "Trouvez un objet",
  "howItWorks.step1.description": "Recherchez des appareils photo, outils et matériel auprès de propriétaires de votre ville.",
  "howItWorks.step2.title": "Demandez vos dates",
  "howItWorks.step2.description": "Envoyez vos dates au propriétaire et convenez des détails directement.",
  "howItWorks.step3.title": "Payez au retrait",
  "howItWorks.step3.description": "Aucun paiement en ligne. Réglez avec le propriétaire lors du retrait.",
  "owner.title": "Gagnez avec ce que vous possédez",
  "owner.subhead": "Publiez vos objets rarement utilisés et gagnez un revenu supplémentaire auprès de voisins qui en ont besoin.",
  "owner.cta": "Publier votre premier objet",
  "owner.mockCard.title": "Vous avez gagné",
  "owner.mockCard.thisMonth": "ce mois-ci",
  "owner.mockCard.total": "Total",
  "owner.item1.label": "Drone",
  "owner.item2.label": "Échelle",
  "owner.item3.label": "Appareil photo",
  "owner.item4.label": "Enceinte",
  "trust.title": "Confiance et sécurité",
  "trust.subhead": "Louez directement auprès de propriétaires proches, avec des prix journaliers clairs.",
  "trust.item1.title": "Payez le propriétaire directement",
  "trust.item1.description": "Espèces ou virement au retrait — Krili ne conserve jamais votre argent.",
  "trust.item2.title": "Prix affichés",
  "trust.item2.description": "Chaque annonce affiche son tarif journalier avant votre demande.",
  "trust.item3.title": "Des voisins, pas des inconnus",
  "trust.item3.description": "Louez auprès de propriétaires à Alger, Oran, Constantine et ailleurs.",
  "footer.tagline": "Louez ce dont vous avez besoin. Partagez ce que vous possédez.",
  "footer.rights": "© 2026 Krili. Tous droits réservés.",
  "footer.followUs": "Suivez-nous",
  "footer.contact": "Contactez-nous",
  "footer.legal": "Mentions légales",
  "footer.social.facebook": "Facebook",
  "footer.social.instagram": "Instagram",
  "footer.social.x": "X",
  "footer.social.linkedIn": "LinkedIn",
  "listing.details": "Détails de l'annonce",
  "listing.requestRental": "Demander la location",
  "listing.requestSent": "Demande envoyée",
  "listing.requestPending": "Demande en attente",
  "listing.accepted": "Accepté",
  "listing.rejected": "Rejeté",
  "listing.estimatedTotal": "Total estimé",
  "listing.selectDates": "Sélectionner les dates",
  "listing.checkAvailability": "Vérifier la disponibilité",
  "listing.availabilityCalendar": "Calendrier de disponibilité",
  "listing.ownerSince": "Propriétaire depuis",
  "listing.responseRate": "Taux de réponse",
  "dashboard.renter.welcome": "Bon retour",
  "dashboard.renter.activeRequests": "Demandes actives",
  "dashboard.renter.pendingRequests": "Demandes en attente",
  "dashboard.renter.acceptedRentals": "Locations acceptées",
  "dashboard.renter.pastRentals": "Locations passées",
  "dashboard.owner.welcome": "Bon retour",
  "dashboard.owner.overview": "Vue d'ensemble",
  "dashboard.owner.activeListings": "Annonces actives",
  "dashboard.owner.pendingRequests": "Demandes en attente",
  "dashboard.owner.acceptedRequests": "Demandes acceptées",
  "dashboard.owner.earnings": "Revenus simulés",
  "dashboard.owner.simulated": "Démo uniquement — pas de vraies transactions",
  "dashboard.owner.incomingRequests": "Demandes entrantes",
  "dashboard.owner.createListing": "Créer une annonce",
  "createListing.title": "Créer une annonce",
  "createListing.subhead": "Partagez votre objet avec des voisins qui en ont besoin.",
  "createListing.step1": "Titre de l'objet",
  "createListing.step2": "Description",
  "createListing.step3": "Catégorie",
  "createListing.step4": "Photos",
  "createListing.step5": "Prix quotidien",
  "createListing.step6": "Ville et localisation",
  "createListing.step7": "Disponibilité",
  "createListing.step8": "Conditions de location",
  "createListing.step9": "Aperçu et publication",
  "createListing.publish": "Publier l'annonce",
  "createListing.preview": "Aperçu",
  "auth.signInTitle": "Se connecter à Krili",
  "auth.signInSubhead": "Bon retour. Connectez-vous pour continuer.",
  "auth.renter": "Locataire",
  "auth.owner": "Propriétaire",
  "auth.demoHint": "Connectez-vous pour envoyer une demande de location.",
  "auth.signUpTitle": "Créez votre compte",
  "auth.signUpSubhead": "Rejoignez Krili pour louer et partager des objets dans votre quartier.",
  "auth.checkEmail": "Compte créé. Vérifiez votre e-mail pour confirmer votre adresse, puis connectez-vous.",
  "auth.invalidCredentials": "E-mail ou mot de passe incorrect.",
  "auth.passwordMismatch": "Les mots de passe ne correspondent pas.",
  "auth.genericError": "Une erreur est survenue. Veuillez réessayer.",
  "auth.benefit1.title": "Gratuit",
  "auth.benefit1.desc": "Créez un compte et louez en quelques secondes.",
  "auth.benefit2.title": "Payer au retrait",
  "auth.benefit2.desc": "Aucun paiement en ligne — réglez avec le propriétaire.",
  "auth.benefit3.title": "Gagnez avec l'inutilisé",
  "auth.benefit3.desc": "Louez ce que vous utilisez peu et gagnez.",
  "auth.terms.agree": "J'accepte les <TermsLink></TermsLink> et la <PrivacyLink></PrivacyLink>",
  "auth.passwordHint": "Au moins 6 caractères",
  "auth.showPassword": "Afficher le mot de passe",
  "auth.errorEmailExists": "Un compte avec cet e-mail existe déjà. Essayez de vous connecter.",
  "auth.strength.weak": "Faible",
  "auth.strength.medium": "Moyen",
  "auth.strength.strong": "Fort",
  "nav.signUp": "S'inscrire",
  "category.photography": "Matériel photographique",
  "category.tools": "Outils et équipement quotidiens",
  "category.events": "Matériel événementiel",
  "category.camping": "Camping et plein air",
  "category.sports": "Sports et loisirs",
  "category.electronics": "Électronique",
  "category.music": "Instruments de musique",
  "category.party": "Articles de fête",
  "category.empty.title": "Aucun objet dans cette catégorie",
  "category.empty.desc": "Revenez plus tard — de nouveaux objets sont ajoutés régulièrement.",
  "status.active": "Actif",
  "status.draft": "Brouillon",
  "status.sold": "Vendu",
  "nav.myListings": "Mes annonces",
  "nav.myRequests": "Mes demandes",
  "nav.myRentals": "Mes locations",
  "sortRatedHigh": "Mieux noté",
  "priceRange": "Gamme de prix",
  "minPrice": "Min",
  "maxPrice": "Max",
  "minDailyPrice": "Prix journalier min.",
  "maxDailyPrice": "Prix journalier max.",
  "completed": "Terminé",
  "requestDetails": "Détails de la demande",
  "requestStatus": "Statut",
  "requestDate": "Demandé le",
  "rentalDates": "Dates de location",
  "estimatedPrice": "Prix estimé",
  "noRentals": "Aucune location",
  "noRentalsDescription": "Vous n'avez pas encore effectué de demande de location.",
  "startDate": "Date de début",
  "endDate": "Date de fin",
  "rentalDuration": "Durée",
  "requestConfirmed": "Demande de location soumise avec succès",
  "viewListing": "Voir l'annonce",
  "common.all": "Tout",
  "common.viewAll": "Tout voir",
  "common.items": "objets",
  "search.what": "Quoi",
  "search.where": "Où",
  "common.phone": "Téléphone",
  "common.email": "E-mail",
  "common.name": "Nom",
  "common.password": "Mot de passe",
  "common.confirmPassword": "Confirmer le mot de passe",
  "common.required": "Ce champ est requis",
  "common.invalidEmail": "Veuillez entrer un e-mail valide",
  "common.tooShort": "Cette valeur est trop courte",
  "common.photos": "Photos",
  "common.addPhoto": "Ajouter une photo",
  "common.dailyPrice": "Prix quotidien",
  "common.rentalConditions": "Conditions de location",
  "common.previewAndPublish": "Aperçu et publication",
  "common.noListings": "Aucune annonce pour l'instant",
  "common.noListingsDescription": "Vous n'avez pas encore créé d'annonce. Commencez par publier votre premier objet.",
  "common.publishListing": "Publier l'annonce",
  "common.viewListing": "Voir l'annonce",
  "common.accept": "Accepter",
  "common.reject": "Rejeter",
  "common.markCompleted": "Marquer comme terminé",
  "common.requests": "Demandes",
  "common.rentals": "Locations",
  "common.earningsEstimate": "Estimation des revenus",
  "common.simulatedEarnings": "Revenus simulés",
  "common.listAnItemSubhead": "Publiez vos objets rarement utilisés et gagnez auprès de vos voisins.",
  "common.startEarning": "Commencer à gagner",
  "footer.links.renters": "Pour les locataires",
  "footer.links.owners": "Pour les propriétaires",
  "footer.links.about": "À propos de Krili",
  "footer.links.help": "Centre d'aide",
  "footer.links.privacy": "Politique de confidentialité",
  "footer.links.terms": "Conditions d'utilisation",
  "nav.cart": "Panier",
  "common.cart": "Panier",
  "common.checkout": "Paiement",
  "common.emptyCart": "Votre panier est vide",
  "common.continueShopping": "Continuer les achats",
  "common.myAccount": "Mon compte",
  "common.settings": "Paramètres",
  "common.helpCenter": "Centre d'aide",
  "common.signInToContinue": "Connectez-vous pour continuer",
  "common.createAccount": "Créer un compte",
  "common.or": "ou",
  "common.alreadyHaveAccount": "Vous avez déjà un compte ?",
  "common.dontHaveAccount": "Vous n'avez pas de compte ?",
  "common.optional": "Facultatif",
  "common.imageUrl": "URL de l'image",
  "common.invalidUrl": "Entrez une URL valide",
  "common.invalidPrice": "Entrez un prix valide",
  "common.image": "Image",
  "common.profilePhoto": "Photo de profil",
  "upload.chooseImage": "Choisir une image",
  "upload.replace": "Remplacer",
  "upload.fileTooLarge": "Le fichier est trop volumineux",
  "upload.invalidType": "Seules les images JPEG, PNG ou WebP sont acceptées",
  "upload.failed": "Échec de l'envoi. Veuillez réessayer.",
  "upload.maxSize": "Taille max",
  "common.listingCreated": "Annonce publiée !",
  "common.createFailed": "Impossible de publier l'annonce. Réessayez.",
  "common.forgotPassword": "Mot de passe oublié ?",
  "common.resetPassword": "Réinitialiser le mot de passe",
  "common.changeLanguage": "Changer de langue",
  "common.selectLanguage": "Sélectionner la langue",
  "lang.english": "Anglais",
  "lang.french": "Français",
  "lang.arabic": "العربية",
  "common.apply": "Appliquer",
  "common.applying": "Application",
  "common.remove": "Retirer",
  "common.filters": "Filtres",
  "common.activeFilters": "Filtres actifs",
  "common.showingResults": "Affichage des résultats",
  "common.of": "sur",
  "common.results": "résultats",
  "common.mapView": "Vue carte",
  "common.listView": "Vue liste",
  "common.saveListing": "Enregistrer l'annonce",
  "common.saved": "Enregistré",
  "common.share": "Partager",
  "common.messageOwner": "Contacter le propriétaire",
  "common.reportListing": "Signaler l'annonce",
  "common.blockUser": "Bloquer l'utilisateur",
  "common.verifiedOwner": "Propriétaire vérifié",
  "common.identityVerified": "Identité vérifiée",
  "common.responseTime": "Temps de réponse",
  "common.responseWithin": "Répond dans",
  "common.hour": "heure",
  "common.hours": "heures",
  "common.day": "jour",
  "common.days": "jours",
  "common.week": "semaine",
  "common.month": "mois",
  "common.securityDeposit": "Dépôt de garantie",
  "common.deliveryAvailable": "Livraison disponible",
  "common.pickupOnly": "Remise en main propre uniquement",
  "common.condition": "État",
  "common.brandNew": "Neuf",
  "common.likeNew": "Comme neuf",
  "common.good": "Bon état",
  "common.fair": "État correct",
  "common.poor": "Mauvais état",
  "common.dimensions": "Dimensions",
  "common.weight": "Poids",
  "common.material": "Matériau",
  "common.color": "Couleur",
  "common.warranty": "Garantie",
  "common.includes": "Inclut",
  "common.requirements": "Exigences",
  "common.ageRequirement": "Âge requis",
  "common.idRequired": "Pièce d'identité requise",
  "common.depositRequired": "Dépôt requis",
  "common.cancellationPolicy": "Politique d'annulation",
  "common.flexible": "Flexible",
  "common.moderate": "Modérée",
  "common.strict": "Stricte",
  "common.fullRefund": "Remboursement intégral",
  "common.partialRefund": "Remboursement partiel",
  "common.noRefund": "Pas de remboursement",
  "common.checkIn": "Arrivée",
  "common.checkOut": "Départ",
  "common.instantBook": "Réservation instantanée",
  "common.requestToBook": "Demande de réservation",
  "common.hostCancellation": "Annulation par l'hôte",
  "common.guestCancellation": "Annulation par le voyageur",
  "common.extenuatingCircumstances": "Circonstances atténuantes",
  "common.reviewTitle": "Titre de l'avis",
  "common.reviewRating": "Note de l'avis",
  "common.writeReview": "Écrire un avis",
  "common.submitReview": "Envoyer l'avis",
  "common.reviewAdded": "Avis ajouté",
  "common.averageRating": "Note moyenne",
  "common.basedOn": "sur la base de",
  "common.reviewsCount": "avis",
  "common.noReviewsYet": "Aucun avis pour l'instant",
  "common.beTheFirst": "Soyez le premier à donner un avis",
  "common.reviewer": "Auteur",
  "common.verifiedReview": "Avis vérifié",
  "common.hostReview": "Avis hôte",
  "common.guestReview": "Avis voyageur",
  "common.reviewResponse": "Réponse à l'avis",
  "common.responseFromHost": "Réponse de l'hôte",
  "common.responseFromGuest": "Réponse du voyageur",
  "common.editReview": "Modifier l'avis",
  "common.deleteReview": "Supprimer l'avis",
  "common.reportReview": "Signaler l'avis",
  "common.markHelpful": "Marquer comme utile",
  "common.helpful": "Utile",
  "common.notHelpful": "Pas utile",
  "common.reviewsSort": "Trier les avis",
  "common.recent": "Récents",
  "common.highestRating": "Note la plus élevée",
  "common.lowestRating": "Note la plus basse",
  "common.reviewsFilter": "Filtrer les avis",
  "common.withRating": "Avec note",
  "common.withPhotos": "Avec photos",
  "common.hostOnly": "Hôte uniquement",
  "common.guestOnly": "Voyageur uniquement",
  "common.allReviews": "Tous les avis",
  "common.pagination": "Pagination",
  "common.previous": "Précédent",
  "common.next": "Suivant",
  "common.page": "Page",
  "common.ofPage": "sur",
  "common.showingPage": "Affichage de la page",
  "common.itemsPerPage": "Éléments par page",
  "common.jumpToPage": "Aller à la page",
  "common.goToPage": "Aller à la page",
  "common.filterByRating": "Filtrer par note",
  "common.filterByDate": "Filtrer par date",
  "common.filterByHost": "Filtrer par hôte",
  "common.filterByGuest": "Filtrer par voyageur",
  "common.clearAll": "Tout effacer",
  "common.selectAll": "Tout sélectionner",
  "common.selectNone": "Rien sélectionner",
  "common.bulkAction": "Action groupée",
  "common.archive": "Archiver",
  "common.republish": "Republier",
  "common.archived": "Archivée",
  "common.renter": "Locataire",
  "common.listingUpdated": "Annonce mise à jour",
  "common.allCategories": "Toutes les catégories",
  "common.allCities": "Toutes les villes",
  "common.listing": "Annonce",
  "listing.notFound": "Annonce introuvable",
  "listing.notFoundDescription": "L'annonce que vous cherchez n'existe pas.",
  "listing.selectBothDates": "Veuillez sélectionner les dates de début et de fin",
  "listing.futureDates": "Veuillez sélectionner des dates futures",
  "listing.endAfterStart": "La date de fin doit être après la date de début",
  "listing.notAvailable": "Cet article n'est pas disponible à la location",
  "listing.cannotRentOwn": "Vous ne pouvez pas demander votre propre annonce",
  "listing.requestFailed": "Échec de l'envoi de la demande. Réessayez.",
  "request.notFound": "Demande introuvable",
  "request.notFoundDescription": "La demande de location que vous cherchez n'existe pas.",
  "footer.verifiedCommunity": "Communauté vérifiée",
  "footer.secureMessaging": "Messagerie sécurisée",
  "hero.badge": "Disponible en English, Français & العربية",
  "common.restore": "Restaurer",
  "common.duplicate": "Dupliquer",
  "common.export": "Exporter",
  "common.import": "Importer",
  "common.print": "Imprimer",
  "common.download": "Télécharger",
  "common.upload": "Télécharger (envoyer)",
  "common.dragAndDrop": "Glisser-déposer",
  "common.browseFiles": "Parcourir les fichiers",
  "common.supportedFormats": "Formats pris en charge",
  "common.maxFileSize": "Taille max du fichier",
  "common.maxImages": "Nombre max d'images",
  "common.imageUploaded": "Image envoyée",
  "common.imageFailed": "Échec de l'envoi de l'image",
  "common.reorderImages": "Réorganiser les images",
  "common.setCoverImage": "Définir comme image de couverture",
  "common.removeImage": "Supprimer l'image",
  "common.altText": "Texte alternatif",
  "common.imageDescription": "Description de l'image",
  "common.imageTitle": "Titre de l'image",
  "common.caption": "Légende",
  "common.tags": "Étiquettes",
  "common.addTag": "Ajouter une étiquette",
  "common.tag": "Étiquette",
  "common.slug": "Identifiant",
  "common.metaTitle": "Titre méta",
  "common.metaDescription": "Description méta",
  "common.seo": "Référencement",
  "common.published": "Publié",
  "common.unpublished": "Non publié",
  "common.scheduled": "Planifié",
  "common.schedulePublish": "Planifier la publication",
  "common.publishDate": "Date de publication",
  "common.publishTime": "Heure de publication",
  "common.timezone": "Fuseau horaire",
  "common.utc": "UTC",
  "common.localTime": "Heure locale",
  "common.dateFormat": "Format de date",
  "common.timeFormat": "Format d'heure",
  "common.weekStarts": "La semaine commence le",
  "common.monday": "Lundi",
  "common.sunday": "Dimanche",
  "common.firstDayOfWeek": "Premier jour de la semaine",
  "common.calendarView": "Vue calendrier",
  "common.monthView": "Vue mois",
  "common.weekView": "Vue semaine",
  "common.dayView": "Vue jour",
  "common.agendaView": "Vue agenda",
  "common.today": "Aujourd'hui",
  "common.currentMonth": "Mois courant",
  "common.previousMonth": "Mois précédent",
  "common.nextMonth": "Mois suivant",
  "common.previousYear": "Année précédente",
  "common.nextYear": "Année suivante",
  "common.selectDate": "Sélectionner une date",
  "common.selectDates": "Sélectionner des dates",
  "common.selectedDates": "Dates sélectionnées",
  "common.dateRange": "Plage de dates",
  "common.startDate": "Date de début",
  "common.endDate": "Date de fin",
  "common.checkInDate": "Date d'arrivée",
  "common.checkOutDate": "Date de départ",
  "common.nights": "nuits",
  "common.night": "nuit",
  "common.checkInTime": "Heure d'arrivée",
  "common.checkOutTime": "Heure de départ",
  "common.flexibleDates": "Dates flexibles",
  "common.flexibleCheckIn": "Arrivée flexible",
  "common.flexibleCheckOut": "Départ flexible",
  "common.instantConfirm": "Confirmation instantanée",
  "common.requestConfirm": "Demande de confirmation",
  "common.preApproval": "Préapprobation",
  "common.preApproved": "Préapprouvé",
  "common.notPreApproved": "Non préapprouvé",
  "common.specialRequest": "Demande spéciale",
  "common.addSpecialRequest": "Ajouter une demande spéciale",
  "common.specialRequests": "Demandes spéciales",
  "common.guestNotes": "Notes voyageur",
  "common.hostNotes": "Notes hôte",
  "common.internalNotes": "Notes internes",
  "common.visibleToGuest": "Visible pour le voyageur",
  "common.visibleToHost": "Visible pour l'hôte",
  "common.private": "Privé",
  "common.public": "Public",
  "common.onlyMe": "Moi uniquement",
  "common.followers": "Abonnés",
  "common.following": "Abonnements",
  "common.follow": "Suivre",
  "common.unfollow": "Ne plus suivre",
  "common.follower": "Abonné",
  "common.followingCount": "Abonnements",
  "common.followersCount": "Abonnés",
  "common.profilePicture": "Photo de profil",
  "common.coverPhoto": "Photo de couverture",
  "common.bio": "Biographie",
  "common.website": "Site web",
  "common.instagram": "Instagram",
  "common.facebook": "Facebook",
  "common.twitter": "Twitter",
  "common.linkedin": "LinkedIn",
  "common.languages": "Langues",
  "common.spokenLanguages": "Langues parlées",
  "common.aboutMe": "À propos de moi",
  "common.myListingsCount": "Mes annonces",
  "common.myReviewsCount": "Mes avis",
  "common.myRatingsCount": "Mes notes",
  "common.joined": "Rejoint le",
  "common.memberSince": "Membre depuis",
  "common.lastSeen": "Dernière connexion",
  "common.online": "En ligne",
  "common.offline": "Hors ligne",
  "common.away": "Absent",
  "common.busy": "Occupé",
  "common.doNotDisturb": "Ne pas déranger",
  "common.invisible": "Invisible",
  "common.status": "Statut",
  "common.statusMessage": "Message de statut",
  "common.setStatus": "Définir le statut",
  "common.statusOptions": "Options de statut",
  "common.notificationSettings": "Paramètres de notification",
  "common.emailNotifications": "Notifications par e-mail",
  "common.pushNotifications": "Notifications push",
  "common.smsNotifications": "Notifications SMS",
  "common.marketingEmails": "E-mails marketing",
  "common.newsletter": "Newsletter",
  "common.promotions": "Promotions",
  "common.updates": "Mises à jour",
  "common.security": "Sécurité",
  "common.passwordChange": "Changement de mot de passe",
  "common.twoFactor": "Authentification à deux facteurs",
  "common.twoFactorAuth": "Authentification à deux facteurs",
  "common.recoveryCodes": "Codes de récupération",
  "common.trustedDevices": "Appareils de confiance",
  "common.activeSessions": "Sessions actives",
  "common.logoutAll": "Déconnecter de tous",
  "common.session": "Session",
  "common.device": "Appareil",
  "common.browser": "Navigateur",
  "common.ipAddress": "Adresse IP",
  "common.locationAccess": "Accès à la localisation",
  "common.lastActivity": "Dernière activité",
  "common.privacySettings": "Paramètres de confidentialité",
  "common.profileVisibility": "Visibilité du profil",
  "common.showEmail": "Afficher l'e-mail",
  "common.showPhone": "Afficher le téléphone",
  "common.showLocation": "Afficher la localisation",
  "common.showReviews": "Afficher les avis",
  "common.showRatings": "Afficher les notes",
  "common.showListings": "Afficher les annonces",
  "common.dataDownload": "Télécharger les données",
  "common.dataDelete": "Supprimer les données",
  "common.accountDelete": "Supprimer le compte",
  "common.deactivateAccount": "Désactiver le compte",
  "common.deleteAccount": "Supprimer le compte",
  "common.permanent": "Permanent",
  "common.irreversible": "Irréversible",
  "common.confirmDelete": "Confirmer la suppression",
  "common.enterPassword": "Entrez le mot de passe",
  "common.confirmAction": "Confirmer l'action",
  "common.areYouSure": "Êtes-vous sûr ?",
  "common.thisCannotBeUndone": "Ceci est irréversible",
  "common.contactSupport": "Contacter le support",
  "common.supportEmail": "E-mail du support",
  "common.supportPhone": "Téléphone du support",
  "common.supportHours": "Horaires du support",
  "common.responseTimeSupport": "Temps de réponse",
  "common.helpArticles": "Articles d'aide",
  "common.faq": "FAQ",
  "common.tutorials": "Tutoriels",
  "common.contactForm": "Formulaire de contact",
  "common.subject": "Sujet",
  "common.message": "Message",
  "common.attachFile": "Joindre un fichier",
  "common.sendMessage": "Envoyer le message",
  "common.messageSent": "Message envoyé",
  "common.messageFailed": "Échec de l'envoi du message",
  "common.conversation": "Conversation",
  "common.conversations": "Conversations",
  "common.newMessage": "Nouveau message",
  "common.unread": "Non lu",
  "common.read": "Lu",
  "common.archiveConversation": "Archiver la conversation",
  "common.deleteConversation": "Supprimer la conversation",
  "common.blockContact": "Bloquer le contact",
  "common.reportContact": "Signaler le contact",
  "common.markAsRead": "Marquer comme lu",
  "common.markAsUnread": "Marquer comme non lu",
  "common.pinConversation": "Épingler la conversation",
  "common.unpinConversation": "Détacher la conversation",
  "common.muteConversation": "Mettre en sourdine",
  "common.unmuteConversation": "Réactiver le son",
  "common.notifications": "Notifications",
  "common.notification": "Notification",
  "common.allNotifications": "Toutes les notifications",
  "common.unreadNotifications": "Notifications non lues",
  "common.markAllAsRead": "Tout marquer comme lu",
  "common.clearAllNotifications": "Effacer toutes les notifications",
  "common.notificationPreferences": "Préférences de notification",
  "common.newListingNotification": "Nouvelle annonce",
  "common.newRequestNotification": "Nouvelle demande",
  "common.newMessageNotification": "Nouveau message",
  "common.newReviewNotification": "Nouvel avis",
  "common.promotionalNotification": "Promotionnel",
  "common.systemNotification": "Système",
  "common.securityNotification": "Sécurité",
  "common.billingNotification": "Facturation",
  "common.bookingNotification": "Réservation",
  "common.paymentNotification": "Paiement",
  "common.refundNotification": "Remboursement",
  "common.disputeNotification": "Litige",
  "common.reviewNotification": "Avis",
  "common.mentionNotification": "Mention",
  "common.tagNotification": "Étiquette",
  "common.followNotification": "Abonnement",
  "common.likeNotification": "J'aime",
  "common.commentNotification": "Commentaire",
  "common.shareNotification": "Partage",
  "common.saveNotification": "Enregistrement",
  "common.inviteNotification": "Invitation",
  "common.referralNotification": "Parrainage",
  "common.rewardNotification": "Récompense",
  "common.achievementNotification": "Réussite",
  "common.badgeNotification": "Badge",
  "common.levelUpNotification": "Passage de niveau",
  "common.milestoneNotification": "Étape",
  "common.anniversaryNotification": "Anniversaire",
  "common.birthdayNotification": "Anniversaire",
  "common.holidayNotification": "Jour férié",
  "common.eventNotification": "Événement",
  "common.webinarNotification": "Webinaire",
  "common.meetingNotification": "Réunion",
  "common.callNotification": "Appel",
  "common.videoNotification": "Vidéo",
  "common.audioNotification": "Audio",
  "common.screenShareNotification": "Partage d'écran",
  "common.fileTransferNotification": "Transfert de fichier",
  "common.integrationNotification": "Intégration",
  "common.apiNotification": "API",
  "common.webhookNotification": "Webhook",
  "common.syncNotification": "Synchronisation",
  "common.backupNotification": "Sauvegarde",
  "common.restoreNotification": "Restauration",
  "common.exportNotification": "Exportation",
  "common.importNotification": "Importation",
  "common.printNotification": "Impression",
  "common.downloadNotification": "Téléchargement",
  "common.uploadNotification": "Envoi",
  "common.processingNotification": "Traitement",
  "common.completedNotification": "Terminé",
  "common.failedNotification": "Échoué",
  "common.cancelledNotification": "Annulé",
  "common.pendingNotification": "En attente",
  "common.scheduledNotification": "Planifié",
  "common.overdueNotification": "En retard",
  "common.upcomingNotification": "À venir",
  "common.pastNotification": "Passé",
  "common.futureNotification": "Futur",
  "common.recentNotification": "Récent",
  "common.popularNotification": "Populaire",
  "common.trendingNotification": "Tendance",
  "common.featuredNotification": "À la une",
  "common.recommendedNotification": "Recommandé",
  "common.suggestedNotification": "Suggéré",
  "common.personalizedNotification": "Personnalisé",
  "common.customNotification": "Personnalisé",
  "common.defaultNotification": "Par défaut",
  "common.alertNotification": "Alerte",
  "common.warningNotification": "Avertissement",
  "common.errorNotification": "Erreur",
  "common.infoNotification": "Information",
  "common.successNotification": "Succès",
  "common.notificationSound": "Son de notification",
  "common.notificationVibration": "Vibration",
  "common.notificationLED": "LED",
  "common.notificationBadge": "Badge",
  "common.notificationBanner": "Bannière",
  "common.notificationToast": "Toast",
  "common.notificationDrawer": "Tiroir",
  "common.notificationCenter": "Centre",
  "common.notificationInbox": "Boîte de réception",
  "common.notificationArchive": "Archives",
  "common.notificationTrash": "Corbeille",
  "common.notificationSpam": "Spam",
  "common.notificationPromotions": "Promotions",
  "common.notificationSocial": "Social",
  "common.notificationUpdates": "Mises à jour",
  "common.notificationForums": "Forums",
  "common.notificationGroups": "Groupes",
  "common.notificationChannels": "Canaux",
  "common.notificationThreads": "Fils de discussion",
  "common.notificationMentions": "Mentions",
  "common.notificationReplies": "Réponses",
  "common.notificationReactions": "Réactions",
  "common.notificationDirect": "Message direct",
  "common.notificationComments": "Commentaires",
  "common.notificationShares": "Partages",
  "common.notificationSaves": "Enregistrements",
  "common.notificationLikes": "J'aime",
  "common.notificationFollows": "Abonnements",
  "common.notificationInvites": "Invitations",
  "common.notificationReferrals": "Parrainages",
  "common.notificationRewards": "Récompenses",
  "common.notificationAchievements": "Réussites",
  "common.notificationBadges": "Badges",
  "common.notificationLevels": "Niveaux",
  "common.notificationMilestones": "Étapes",
  "common.notificationAnniversaries": "Anniversaires",
  "common.notificationBirthdays": "Anniversaires",
  "common.notificationHolidays": "Jours fériés",
};

const ar: Translations = {
  "nav.home": "الرئيسية",
  "nav.explore": "استكشف",
  "nav.listings": "الإعلانات",
  "nav.createListing": "أضف عنصرًا",
  "nav.dashboard": "لوحة المستأجر",
  "nav.ownerDashboard": "لوحة المالك",
  "nav.renterDashboard": "لوحة المستأجر",
  "nav.profile": "الملف الشخصي",
  "nav.signIn": "تسجيل الدخول",
  "nav.signOut": "تسجيل الخروج",
  "nav.switchToRenter": "التحول إلى مستأجر",
  "nav.switchToOwner": "التحول إلى مالك",
  "nav.language": "اللغة",
  "common.search": "بحث",
  "common.exploreItems": "استكشف العناصر",
  "common.listAnItem": "أضف عنصرًا",
  "common.submit": "إرسال",
  "common.cancel": "إلغاء",
  "common.save": "حفظ",
  "common.edit": "تعديل",
  "common.delete": "حذف",
  "back": "العودة",
  "close": "إغلاق",
  "loading": "جاري التحميل",
  "error": "خطأ",
  "success": "نجاح",
  "available": "متاح",
  "pending": "معلق",
  "accepted": "مقبول",
  "rejected": "مرفوض",
  "featured": "مميز",
  "perDay": "/ يوم",
  "perDayFull": "في اليوم",
  "total": "المجموع",
  "days": "أيام",
  "location": "الموقع",
  "category": "الفئة",
  "price": "السعر",
  "rating": "التقييم",
  "reviews": "التعليقات",
  "owner": "المالك",
  "description": "الوصف",
  "availability": "التوفر",
  "rentalConditions": "شروط الإيجار",
  "relatedListings": "إعلانات ذات صلة",
  "noResults": "لا توجد نتائج",
  "noResultsDescription": "حاول تعديل بحثك أو عوامل التصفية.",
  "clearFilters": "مسح عوامل التصفية",
  "sortBy": "ترتيب حسب",
  "sortFeatured": "مميز",
  "sortPriceLow": "السعر: من الأدنى إلى الأعلى",
  "sortPriceHigh": "السعر: من الأعلى إلى الأدنى",
  "city": "المدينة",
  "cityPlaceholder": "المدينة أو الحي",
  "whatAreYouLookingFor": "ماذا تبحث عن؟",
  "hero.headline": "تحتاج إلى شيء؟.",
  "hero.subhead": "اكتشف العناصر المفيدة حولك واستأجرها مباشرة من ملاكها.",
  "hero.primaryCTA": "استكشف العناصر",
  "hero.secondaryCTA": "أضف عنصرًا",
  "hero.highlight": "استأجره بالقرب منك.",
  "hero.trust1.title": "لا دفع عبر الإنترنت",
  "hero.trust1.desc": "سوِّ مع المالك عند الاستلام",
  "hero.trust2.title": "أسعار واضحة",
  "hero.trust2.desc": "يُعرض السعر اليومي قبل إرسال طلبك",
  "hero.trust3.title": "مالكون محليون",
  "hero.trust3.desc": "استأجر من جيرانك القريبين",
  "hero.visualAlt": "عناصر قابلة للإيجار: طائرة وسُلَّم وكاميرا ومكبر صوت",
  "categories.title": "الفئات الشعبية",
  "categories.subtitle": "تصفح العناصر حسب الفئة",
  "featured.title": "الإعلانات المميزة",
  "featured.subtitle": "عناصر مختارة متاحة بالقرب منك",
  "howItWorks.title": "كيف يعمل كريلي",
  "howItWorks.subtitle": "استأجر ما تحتاجه، وشارك ما تملك.",
  "howItWorks.step1.title": "ابحث عن عنصر",
  "howItWorks.step1.description": "ابحث عن كاميرات وأدوات ومعدات من مالكين في مدينتك.",
  "howItWorks.step2.title": "اطلب تواريخك",
  "howItWorks.step2.description": "أرسل تواريخك إلى المالك واتفق على التفاصيل مباشرة.",
  "howItWorks.step3.title": "ادفع عند الاستلام",
  "howItWorks.step3.description": "لا دفع عبر الإنترنت. سوِّ مع المالك عند استلام العنصر.",
  "owner.title": "اكسب من ما تملك",
  "owner.subhead": "أضف عناصرك نادر الاستخدام واربح دخلاً إضافيًا من الجيران الذين يحتاجون إليها.",
  "owner.cta": "أضف عنصرك الأول",
  "owner.mockCard.title": "ربحت",
  "owner.mockCard.thisMonth": "هذا الشهر",
  "owner.mockCard.total": "المجموع",
  "owner.item1.label": "طائرة",
  "owner.item2.label": "سُلَّم",
  "owner.item3.label": "كاميرا",
  "owner.item4.label": "مكبر صوت",
  "trust.title": "الثقة والأمان",
  "trust.subhead": "استأجر مباشرة من مالكين قريبين، بأسعار يومية واضحة.",
  "trust.item1.title": "ادفع للمالك مباشرة",
  "trust.item1.description": "نقدًا أو تحويلًا عند الاستلام — كريلي لا يحتفظ بأموالك أبدًا.",
  "trust.item2.title": "أسعار واضحة",
  "trust.item2.description": "كل إعلان يعرض سعره اليومي قبل إرسال طلبك.",
  "trust.item3.title": "جيرانك، لا غرباء",
  "trust.item3.description": "استأجر من مالكين في الجزائر ووهران وقسنطينة وغيرها.",
  "footer.tagline": "استأجر ما تحتاجه. شارك ما تملك.",
  "footer.rights": "© 2026 كريلي. جميع الحقوق محفوظة.",
  "footer.followUs": "تابعونا",
  "footer.contact": "اتصل بنا",
  "footer.legal": "القانوني",
  "footer.social.facebook": "فيسبوك",
  "footer.social.instagram": "إنستغرام",
  "footer.social.x": "X",
  "footer.social.linkedIn": "لينكد إن",
  "listing.details": "تفاصيل الإعلان",
  "listing.requestRental": "طلب إيجار",
  "listing.requestSent": "تم إرسال الطلب",
  "listing.requestPending": "الطلب معلق",
  "listing.accepted": "مقبول",
  "listing.rejected": "مرفوض",
  "listing.estimatedTotal": "المجموع المقدر",
  "listing.selectDates": "اختر التواريخ",
  "listing.checkAvailability": "تحقق من التوفر",
  "listing.availabilityCalendar": "التقويم المتاح",
  "listing.ownerSince": "المالك منذ",
  "listing.responseRate": "معدل الاستجابة",
  "dashboard.renter.welcome": "مرحبًا بعودتك",
  "dashboard.renter.activeRequests": "طلبات نشطة",
  "dashboard.renter.pendingRequests": "طلبات معلقة",
  "dashboard.renter.acceptedRentals": "إيجارات مقبولة",
  "dashboard.renter.pastRentals": "إيجارات سابقة",
  "dashboard.owner.welcome": "مرحبًا بعودتك",
  "dashboard.owner.overview": "نظرة عامة",
  "dashboard.owner.activeListings": "إعلانات نشطة",
  "dashboard.owner.pendingRequests": "طلبات معلقه",
  "dashboard.owner.acceptedRequests": "طلبات مقبولة",
  "dashboard.owner.earnings": "الأرباح المقدرة",
  "dashboard.owner.simulated": "تجربة عرض فقط — ليست معاملات حقيقية",
  "dashboard.owner.incomingRequests": "طلبات واردة",
  "dashboard.owner.createListing": "إنشاء إعلان",
  "createListing.title": "إنشاء إعلان",
  "createListing.subhead": "شارك عنصرك مع الجيران الذين يحتاجون إليه.",
  "createListing.step1": "عنوان العنصر",
  "createListing.step2": "الوصف",
  "createListing.step3": "الفئة",
  "createListing.step4": "الصور",
  "createListing.step5": "السعر اليومي",
  "createListing.step6": "المدينة والموقع",
  "createListing.step7": "التوفر",
  "createListing.step8": "شروط الإيجار",
  "createListing.step9": "معاينة ونشر",
  "createListing.publish": "نشر الإعلان",
  "createListing.preview": "معاينة",
  "auth.signInTitle": "تسجيل الدخول إلى كريلي",
  "auth.signInSubhead": "مرحبًا بعودتك. سجّل الدخول للمتابعة.",
  "auth.renter": "مستأجر",
  "auth.owner": "مالك",
  "auth.demoHint": "سجّل الدخول لإرسال طلب استئجار.",
  "auth.signUpTitle": "أنشئ حسابك",
  "auth.signUpSubhead": "انضم إلى كريلي لاستئجار ومشاركة العناصر في حيّك.",
  "auth.checkEmail": "تم إنشاء الحساب. تحقق من بريدك الإلكتروني لتأكيد عنوانك، ثم سجّل الدخول.",
  "auth.invalidCredentials": "البريد الإلكتروني أو كلمة المرور غير صحيحة.",
  "auth.passwordMismatch": "كلمتا المرور غير متطابقتين.",
  "auth.genericError": "حدث خطأ ما. حاول مرة أخرى.",
  "auth.benefit1.title": "مجاني للانضمام",
  "auth.benefit1.desc": "أنشئ حسابًا في ثوانٍ وابدأ في الاستئجار على الفور.",
  "auth.benefit2.title": "ادفع للمالك عند الاستلام",
  "auth.benefit2.desc": "لا دفع عبر الإنترنت — سدد للمالك عند استلام العنصر.",
  "auth.benefit3.title": "اربح من أغراض لا تستخدمها",
  "auth.benefit3.desc": "أدرج أجهزتك نادر الاستخدام واربح دخلاً إضافيًا من الجيران.",
  "auth.terms.agree": "أوافق على <TermsLink></TermsLink> و <PrivacyLink></PrivacyLink>",
  "auth.passwordHint": "6 أحرف على الأقل",
  "auth.showPassword": "إظهار كلمة المرور",
  "auth.errorEmailExists": "هناك حساب مسجل بهذا البريد الإلكتروني بالفعل. حاول تسجيل الدخول بدلاً من ذلك.",
  "auth.strength.weak": "ضعيف",
  "auth.strength.medium": "متوسط",
  "auth.strength.strong": "قوي",
  "nav.signUp": "إنشاء حساب",
  "category.photography": "معدات التصوير",
  "category.tools": "أدوات ومعدات يومية",
  "category.events": "معدات الفعاليات",
  "category.camping": "التخييم والهواء الطلق",
  "category.sports": "الرياضة والترفيه",
  "category.electronics": "الإلكترونيات",
  "category.music": "الآلات الموسيقية",
  "category.party": "لومسات الحفلات",
  "category.empty.title": "لا توجد عناصر في هذه الفئة",
  "category.empty.desc": "عد لاحقًا — تتم إضافة عناصر جديدة بشكل منتظم.",
  "status.active": "نشط",
  "status.draft": "مسودة",
  "status.sold": "مباع",
  "nav.myListings": "إعلاناتي",
  "nav.myRequests": "طلباتي",
  "nav.myRentals": "إيجاراتي",
  "sortRatedHigh": "الأعلى تقييمًا",
  "priceRange": "نطاق السعر",
  "minPrice": "الأدنى",
  "maxPrice": "الأعلى",
  "minDailyPrice": "الحد الأدنى للسعر اليومي",
  "maxDailyPrice": "الحد الأقصى للسعر اليومي",
  "completed": "مكتمل",
  "requestDetails": "تفاصيل الطلب",
  "requestStatus": "الحالة",
  "requestDate": "تاريخ الطلب",
  "rentalDates": "تواريخ الإيجار",
  "estimatedPrice": "السعر التقديري",
  "noRentals": "لا توجد إيجارات",
  "noRentalsDescription": "لم تقم بأي طلبات إيجار حتى الآن.",
  "startDate": "تاريخ البدء",
  "endDate": "تاريخ الانتهاء",
  "rentalDuration": "المدة",
  "requestConfirmed": "تم إرسال طلب الإيجار بنجاح",
  "viewListing": "عرض الإعلان",
  "common.all": "الكل",
  "common.viewAll": "عرض الكل",
  "common.items": "عناصر",
  "search.what": "ماذا",
  "search.where": "أين",
  "common.phone": "الهاتف",
  "common.email": "البريد الإلكتروني",
  "common.name": "الاسم",
  "common.password": "كلمة المرور",
  "common.confirmPassword": "تأكيد كلمة المرور",
  "common.required": "هذا الحقل مطلوب",
  "common.invalidEmail": "الرجاء إدخال بريد إلكتروني صحيح",
  "common.tooShort": "هذه القيمة قصيرة جدًا",
  "common.photos": "الصور",
  "common.addPhoto": "إضافة صورة",
  "common.dailyPrice": "السعر اليومي",
  "common.rentalConditions": "شروط الإيجار",
  "common.previewAndPublish": "معاينة ونشر",
  "common.noListings": "لا توجد إعلانات حتى الآن",
  "common.noListingsDescription": "لم تنشئ أي إعلانات بعد. ابدأ بنشر عنصرك الأول.",
  "common.publishListing": "نشر الإعلان",
  "common.viewListing": "عرض الإعلان",
  "common.accept": "قبول",
  "common.reject": "رفض",
  "common.markCompleted": "وضع علامة مكتمل",
  "common.requests": "طلبات",
  "common.rentals": "إيجارات",
  "common.earningsEstimate": "تقدير الأرباح",
  "common.simulatedEarnings": "الأرباح المقدرة",
  "common.listAnItemSubhead": "أضف عناصرك نادر الاستخدام واربح من الجيران.",
  "common.startEarning": "ابدأ الربح",
  "footer.links.renters": "للمستأجرين",
  "footer.links.owners": "للملاك",
  "footer.links.about": "عن كريلي",
  "footer.links.help": "مركز المساعدة",
  "footer.links.privacy": "سياسة الخصوصية",
  "footer.links.terms": "الشروط والأحكام",
  "nav.cart": "عربة التسوق",
  "common.cart": "عربة التسوق",
  "common.checkout": "إتمام الدفع",
  "common.emptyCart": "عربة التسوق فارغة",
  "common.continueShopping": "متابعة التسوق",
  "common.myAccount": "حسابي",
  "common.settings": "الإعدادات",
  "common.helpCenter": "مركز المساعدة",
  "common.signInToContinue": "تسجيل الدخول للمتابعة",
  "common.createAccount": "إنشاء حساب",
  "common.or": "أو",
  "common.alreadyHaveAccount": "هل لديك حساب بالفعل؟",
  "common.dontHaveAccount": "ليس لديك حساب؟",
  "common.optional": "اختياري",
  "common.imageUrl": "رابط الصورة",
  "common.invalidUrl": "أدخل رابطًا صالحًا",
  "common.invalidPrice": "أدخل سعرًا صالحًا",
  "common.image": "صورة",
  "common.profilePhoto": "الصورة الشخصية",
  "upload.chooseImage": "اختر صورة",
  "upload.replace": "استبدال",
  "upload.fileTooLarge": "الملف كبير جدًا",
  "upload.invalidType": "يُسمح فقط بصور JPEG أو PNG أو WebP",
  "upload.failed": "فشل الرفع. حاول مرة أخرى.",
  "upload.maxSize": "الحد الأقصى للحجم",
  "common.listingCreated": "تم نشر الإعلان!",
  "common.createFailed": "تعذر نشر الإعلان. حاول مرة أخرى.",
  "common.forgotPassword": "نسيت كلمة المرور؟",
  "common.resetPassword": "إعادة تعيين كلمة المرور",
  "common.changeLanguage": "تغيير اللغة",
  "common.selectLanguage": "اختر اللغة",
  "lang.english": "الإنجليزية",
  "lang.french": "الفرنسية",
  "lang.arabic": "العربية",
  "common.apply": "تطبيق",
  "common.applying": "تطبيق",
  "common.remove": "إزالة",
  "common.filters": "عوامل التصفية",
  "common.activeFilters": "عوامل التصفية النشطة",
  "common.showingResults": "عرض النتائج",
  "common.of": "من",
  "common.results": "نتائج",
  "common.mapView": "عرض الخريطة",
  "common.listView": "عرض القائمة",
  "common.saveListing": "حفظ الإعلان",
  "common.saved": "محفوظ",
  "common.share": "مشاركة",
  "common.messageOwner": "مراسلة المالك",
  "common.reportListing": "الإبلاغ عن الإعلان",
  "common.blockUser": "حظر المستخدم",
  "common.verifiedOwner": "مالك معتمد",
  "common.identityVerified": "الهوية مؤكدة",
  "common.responseTime": "وقت الاستجابة",
  "common.responseWithin": "يستجيب خلال",
  "common.hour": "ساعة",
  "common.hours": "ساعات",
  "common.day": "يوم",
  "common.days": "أيام",
  "common.week": "أسبوع",
  "common.month": "شهر",
  "common.securityDeposit": "تأمين تأميني",
  "common.deliveryAvailable": "التسليم متاح",
  "common.pickupOnly": "استلام فقط",
  "common.condition": "الحالة",
  "common.brandNew": "جديد تمامًا",
  "common.likeNew": "مثل الجديد",
  "common.good": "جيد",
  "common.fair": "مقبول",
  "common.poor": "سيئ",
  "common.dimensions": "الأبعاد",
  "common.weight": "الوزن",
  "common.material": "المادة",
  "common.color": "اللون",
  "common.warranty": "ضمان",
  "common.includes": "يشمل",
  "common.requirements": "المتطلبات",
  "common.ageRequirement": "متطلبات العمر",
  "common.idRequired": "بطاقة هوية مطلوبة",
  "common.depositRequired": "تأمين مطلوب",
  "common.cancellationPolicy": "سياسة الإلغاء",
  "common.flexible": "مرنة",
  "common.moderate": "معتدلة",
  "common.strict": "صارمة",
  "common.fullRefund": "استرداد كامل",
  "common.partialRefund": "استرداد جزئي",
  "common.noRefund": "لا استرداد",
  "common.checkIn": "تسجيل الوصول",
  "common.checkOut": "تسجيل المغادرة",
  "common.instantBook": "حجز فوري",
  "common.requestToBook": "طلب حجز",
  "common.hostCancellation": "إلغاء المضيف",
  "common.guestCancellation": "إلغاء النزلاء",
  "common.extenuatingCircumstances": "ظروف مخففة",
  "common.reviewTitle": "عنوان التقييم",
  "common.reviewRating": "تقييم",
  "common.writeReview": "اكتب تقييمًا",
  "common.submitReview": "إرسال التقييم",
  "common.reviewAdded": "تمت إضافة التقييم",
  "common.averageRating": "متوسط التقييم",
  "common.basedOn": "بناءً على",
  "common.reviewsCount": "تقييمات",
  "common.noReviewsYet": "لا توجد تقييمات حتى الآن",
  "common.beTheFirst": "كن أول من يقيم",
  "common.reviewer": "المقيم",
  "common.verifiedReview": "تقييم مؤكد",
  "common.hostReview": "تقييم المضيف",
  "common.guestReview": "تقييم النزيل",
  "common.reviewResponse": "رد على التقييم",
  "common.responseFromHost": "رد من المضيف",
  "common.responseFromGuest": "رد من النزيل",
  "common.editReview": "تعديل التقييم",
  "common.deleteReview": "حذف التقييم",
  "common.reportReview": "الإبلاغ عن التقييم",
  "common.markHelpful": "ضع علامة كمفيد",
  "common.helpful": "مفيد",
  "common.notHelpful": "غير مفيد",
  "common.reviewsSort": "ترتيب التقييمات",
  "common.recent": "الحديثة",
  "common.highestRating": "أعلى تقييم",
  "common.lowestRating": "أقل تقييم",
  "common.reviewsFilter": "تصفية التقييمات",
  "common.withRating": "مع تقييم",
  "common.withPhotos": "مع صور",
  "common.hostOnly": "المضيف فقط",
  "common.guestOnly": "النزلاء فقط",
  "common.allReviews": "جميع التقييمات",
  "common.pagination": "ترقيم الصفحات",
  "common.previous": "السابق",
  "common.next": "التالي",
  "common.page": "الصفحة",
  "common.ofPage": "من",
  "common.showingPage": "عرض الصفحة",
  "common.itemsPerPage": "عناصر لكل صفحة",
  "common.jumpToPage": "انتقل إلى الصفحة",
  "common.goToPage": "انتقل إلى الصفحة",
  "common.filterByRating": "تصفية حسب التقييم",
  "common.filterByDate": "تصفية حسب التاريخ",
  "common.filterByHost": "تصفية حسب المضيف",
  "common.filterByGuest": "تصفية حسب النزيل",
  "common.clearAll": "مسح الكل",
  "common.selectAll": "تحديد الكل",
  "common.selectNone": "عدم تحديد أي شيء",
  "common.bulkAction": "إجراء جماعي",
  "common.archive": "أرشفة",
  "common.republish": "إعادة النشر",
  "common.archived": "مؤرشفة",
  "common.renter": "المستأجر",
  "common.listingUpdated": "تم تحديث الإعلان",
  "common.allCategories": "كل الفئات",
  "common.allCities": "كل المدن",
  "common.listing": "إعلان",
  "listing.notFound": "الإعلان غير موجود",
  "listing.notFoundDescription": "الإعلان الذي تبحث عنه غير موجود.",
  "listing.selectBothDates": "يرجى تحديد تاريخي البدء والانتهاء",
  "listing.futureDates": "يرجى تحديد تواريخ مستقبلية",
  "listing.endAfterStart": "يجب أن يكون تاريخ الانتهاء بعد تاريخ البدء",
  "listing.notAvailable": "هذا العنصر غير متاح للإيجار",
  "listing.cannotRentOwn": "لا يمكنك طلب إعلانك الخاص",
  "listing.requestFailed": "فشل إرسال الطلب. حاول مرة أخرى.",
  "request.notFound": "الطلب غير موجود",
  "request.notFoundDescription": "طلب الإيجار الذي تبحث عنه غير موجود.",
  "footer.verifiedCommunity": "مجتمع موثّق",
  "footer.secureMessaging": "مراسلة آمنة",
  "hero.badge": "متوفر بالإنجليزية والفرنسية والعربية",
  "common.restore": "استعادة",
  "common.duplicate": "نسخ",
  "common.export": "تصدير",
  "common.import": "استيراد",
  "common.print": "طباعة",
  "common.download": "تحميل",
  "common.upload": "رفع",
  "common.dragAndDrop": "سحب وإفلات",
  "common.browseFiles": "استعراض الملفات",
  "common.supportedFormats": "التنسيقات المدعومة",
  "common.maxFileSize": "الحد الأقصى لحجم الملف",
  "common.maxImages": "الحد الأقصى للصور",
  "common.imageUploaded": "تم تحميل الصورة",
  "common.imageFailed": "فشل تحميل الصورة",
  "common.reorderImages": "إعادة ترتيب الصور",
  "common.setCoverImage": "تعيين صورة الغلاف",
  "common.removeImage": "إزالة الصورة",
  "common.altText": "نص بديل",
  "common.imageDescription": "وصف الصورة",
  "common.imageTitle": "عنوان الصورة",
  "common.caption": "التعليق التوضيحي",
  "common.tags": "العلامات",
  "common.addTag": "إضافة علامة",
  "common.tag": "علامة",
  "common.slug": "العنوان المختصر",
  "common.metaTitle": "العنوان التعريفي",
  "common.metaDescription": "الوصف التعريفي",
  "common.seo": "تحسين محركات البحث",
  "common.published": "منشور",
  "common.unpublished": "غير منشور",
  "common.scheduled": "مجدول",
  "common.schedulePublish": "جدولة النشر",
  "common.publishDate": "تاريخ النشر",
  "common.publishTime": "وقت النشر",
  "common.timezone": "المنطقة الزمنية",
  "common.utc": "توقيت عالمي",
  "common.localTime": "الوقت المحلي",
  "common.dateFormat": "تنسيق التاريخ",
  "common.timeFormat": "تنسيق الوقت",
  "common.weekStarts": "يبدأ الأسبوع في",
  "common.monday": "الاثنين",
  "common.sunday": "الأحد",
  "common.firstDayOfWeek": "أول أيام الأسبوع",
  "common.calendarView": "عرض التقويم",
  "common.monthView": "عرض الشهر",
  "common.weekView": "عرض الأسبوع",
  "common.dayView": "عرض اليوم",
  "common.agendaView": "عرض جدول الأعمال",
  "common.today": "اليوم",
  "common.currentMonth": "الشهر الحالي",
  "common.previousMonth": "الشهر السابق",
  "common.nextMonth": "الشهر التالي",
  "common.previousYear": "السنة السابقة",
  "common.nextYear": "السنة التالية",
  "common.selectDate": "اختر تاريخًا",
  "common.selectDates": "اختر التواريخ",
  "common.selectedDates": "التواريخ المحددة",
  "common.dateRange": "نطاق التواريخ",
  "common.startDate": "تاريخ البداية",
  "common.endDate": "تاريخ النهاية",
  "common.checkInDate": "تاريخ الوصول",
  "common.checkOutDate": "تاريخ المغادرة",
  "common.nights": "ليالٍ",
  "common.night": "ليلة",
  "common.checkInTime": "وقت الوصول",
  "common.checkOutTime": "وقت المغادرة",
  "common.flexibleDates": "تواريخ مرنة",
  "common.flexibleCheckIn": "تسجيل وصول مرن",
  "common.flexibleCheckOut": "تسجيل مغادرة مرن",
  "common.instantConfirm": "تأكيد فوري",
  "common.requestConfirm": "طلب تأكيد",
  "common.preApproval": "موافقة مسبقة",
  "common.preApproved": "موافق عليه مسبقًا",
  "common.notPreApproved": "غير موافق عليه مسبقًا",
  "common.specialRequest": "طلب خاص",
  "common.addSpecialRequest": "إضافة طلب خاص",
  "common.specialRequests": "طلبات خاصة",
  "common.guestNotes": "ملاحظات النزيل",
  "common.hostNotes": "ملاحظات المضيف",
  "common.internalNotes": "ملاحظات داخلية",
  "common.visibleToGuest": "مرئي للنزيل",
  "common.visibleToHost": "مرئي للمضيف",
  "common.private": "خاص",
  "common.public": "عام",
  "common.onlyMe": "أنا فقط",
  "common.followers": "المتابعون",
  "common.following": "المتابعون",
  "common.follow": "تابع",
  "common.unfollow": "إلغاء المتابعة",
  "common.follower": "المتابع",
  "common.followingCount": "المتابعون",
  "common.followersCount": "المتابعون",
  "common.profilePicture": "صورة الملف الشخصي",
  "common.coverPhoto": "صورة الغلاف",
  "common.bio": "نبذة شخصية",
  "common.website": "الموقع الإلكتروني",
  "common.instagram": "إنستغرام",
  "common.facebook": "فيسبوك",
  "common.twitter": "تويتر",
  "common.linkedin": "لينكد إن",
  "common.languages": "اللغات",
  "common.spokenLanguages": "اللغات hablée",
  "common.aboutMe": "عني",
  "common.myListingsCount": "إعلاناتي",
  "common.myReviewsCount": "تقييمي",
  "common.myRatingsCount": "تقييمي",
  "common.joined": "انضم في",
  "common.memberSince": "عضو منذ",
  "common.lastSeen": "ظهور آخر",
  "common.online": "متصل",
  "common.offline": "غير متصل",
  "common.away": "بعيد",
  "common.busy": "مشغول",
  "common.doNotDisturb": "لا تزعج",
  "common.invisible": "غير مرئي",
  "common.status": "الحالة",
  "common.statusMessage": "رسالة الحالة",
  "common.setStatus": "تعيين الحالة",
  "common.statusOptions": "خيارات الحالة",
  "common.notificationSettings": "إعدادات الإشعارات",
  "common.emailNotifications": "إشعارات البريد الإلكتروني",
  "common.pushNotifications": "إشعارات الدفع",
  "common.smsNotifications": "إشعارات الرسائل القصيرة",
  "common.marketingEmails": "رسائل تسويقية",
  "common.newsletter": "نشرة إخبارية",
  "common.promotions": "عروض ترويجية",
  "common.updates": "تحديثات",
  "common.security": "الأمان",
  "common.passwordChange": "تغيير كلمة المرور",
  "common.twoFactor": "المصادقة الثنائية",
  "common.twoFactorAuth": "المصادقة الثنائية",
  "common.recoveryCodes": "رموز الاسترداد",
  "common.trustedDevices": "الأجهزة الموثوقة",
  "common.activeSessions": "الجلسات النشطة",
  "common.logoutAll": "تسجيل الخروج من الكل",
  "common.session": "جلسة",
  "common.device": "الجهاز",
  "common.browser": "المتصفح",
  "common.ipAddress": "عنوان IP",
  "common.locationAccess": "وصول الموقع",
  "common.lastActivity": "آخر نشاط",
  "common.privacySettings": "إعدادات الخصوصية",
  "common.profileVisibility": "رؤية الملف الشخصي",
  "common.showEmail": "إظهار البريد الإلكتروني",
  "common.showPhone": "إظهار الهاتف",
  "common.showLocation": "إظهار الموقع",
  "common.showReviews": "إظهار التعليقات",
  "common.showRatings": "إظهار التقييمات",
  "common.showListings": "إظهار الإعلانات",
  "common.dataDownload": "تحميل البيانات",
  "common.dataDelete": "حذف البيانات",
  "common.accountDelete": "حذف الحساب",
  "common.deactivateAccount": "إلغاء تفعيل الحساب",
  "common.deleteAccount": "حذف الحساب",
  "common.permanent": "دائم",
  "common.irreversible": "لا يمكن التراجع عنه",
  "common.confirmDelete": "تأكيد الحذف",
  "common.enterPassword": "أدخل كلمة المرور",
  "common.confirmAction": "تأكيد الإجراء",
  "common.areYouSure": "هل أنت متأكد؟",
  "common.thisCannotBeUndone": "هذا لا يمكن التراجع عنه",
  "common.contactSupport": "اتصال بالدعم",
  "common.supportEmail": "بريد الدعم الإلكتروني",
  "common.supportPhone": "هاتف الدعم",
  "common.supportHours": "ساعات الدعم",
  "common.responseTimeSupport": "وقت الاستجابة",
  "common.helpArticles": "مقالات المساعدة",
  "common.faq": "الأسئلة الشائعة",
  "common.tutorials": "البرامج التعليمية",
  "common.contactForm": "نموذج الاتصال",
  "common.subject": "الموضوع",
  "common.message": "الرسالة",
  "common.attachFile": "إرفاق ملف",
  "common.sendMessage": "إرسال الرسالة",
  "common.messageSent": "تم إرسال الرسالة",
  "common.messageFailed": "فشل إرسال الرسالة",
  "common.conversation": "محادثة",
  "common.conversations": "محادثات",
  "common.newMessage": "رسالة جديدة",
  "common.unread": "غير مقروءة",
  "common.read": "مقروءة",
  "common.archiveConversation": "أرشفة المحادثة",
  "common.deleteConversation": "حذف المحادثة",
  "common.blockContact": "حظر الاتصال",
  "common.reportContact": "الإبلاغ عن الاتصال",
  "common.markAsRead": "علامة كمقروء",
  "common.markAsUnread": "علامة كغير مقروء",
  "common.pinConversation": "تثبيت المحادثة",
  "common.unpinConversation": "إلغاء تثبيت المحادثة",
  "common.muteConversation": "كتم المحادثة",
  "common.unmuteConversation": "إلغاء كتم المحادثة",
  "common.notifications": "الإشعارات",
  "common.notification": "إشعار",
  "common.allNotifications": "جميع الإشعارات",
  "common.unreadNotifications": "الإشعارات غير المقروءة",
  "common.markAllAsRead": "Determine الكل كمقروء",
  "common.clearAllNotifications": "مسح جميع الإشعارات",
  "common.notificationPreferences": "تفضيلات الإشعارات",
  "common.newListingNotification": "إعلان جديد",
  "common.newRequestNotification": "طلب جديد",
  "common.newMessageNotification": "رسالة جديدة",
  "common.newReviewNotification": "تقييم جديد",
  "common.promotionalNotification": "ترويجي",
  "common.systemNotification": "نظامي",
  "common.securityNotification": "أمان",
  "common.billingNotification": "الفوترة",
  "common.bookingNotification": "حجز",
  "common.paymentNotification": "دفعة",
  "common.refundNotification": "استرداد",
  "common.disputeNotification": "نزاع",
  "common.reviewNotification": "تقييم",
  "common.mentionNotification": "ذكر",
  "common.tagNotification": "تحديد",
  "common.followNotification": "متابعة",
  "common.likeNotification": "إعجاب",
  "common.commentNotification": "تعليق",
  "common.shareNotification": "مشاركة",
  "common.saveNotification": "حفظ",
  "common.inviteNotification": "دعوة",
  "common.referralNotification": "إحالة",
  "common.rewardNotification": "مكافأة",
  "common.achievementNotification": "إنجاز",
  "common.badgeNotification": "شارة",
  "common.levelUpNotification": "ترقية مستوى",
  "common.milestoneNotification": "معلم",
  "common.anniversaryNotification": "ذكرى سنوية",
  "common.birthdayNotification": "عيد ميلاد",
  "common.holidayNotification": "عطلة",
  "common.eventNotification": "حدث",
  "common.webinarNotification": "ندوة عبر الويب",
  "common.meetingNotification": "اجتماع",
  "common.callNotification": "اتصال",
  "common.videoNotification": "فيديو",
  "common.audioNotification": "صوت",
  "common.screenShareNotification": "مشاركة الشاشة",
  "common.fileTransferNotification": "نقل ملف",
  "common.integrationNotification": "تكامل",
  "common.apiNotification": "واجهة برمجة تطبيقات",
  "common.webhookNotification": "مؤشر ويب",
  "common.syncNotification": "مزامنة",
  "common.backupNotification": "نسخة احتياطية",
  "common.restoreNotification": "استعادة",
  "common.exportNotification": "تصدير",
  "common.importNotification": "استيراد",
  "common.printNotification": "طباعة",
  "common.downloadNotification": "تحميل",
  "common.uploadNotification": "رفع",
  "common.processingNotification": "معالجة",
  "common.completedNotification": "مكتمل",
  "common.failedNotification": "فشل",
  "common.cancelledNotification": "ملغي",
  "common.pendingNotification": "معلق",
  "common.scheduledNotification": "مجدول",
  "common.overdueNotification": "متأخر",
  "common.upcomingNotification": "قادم",
  "common.pastNotification": "ماضي",
  "common.futureNotification": "مستقبلي",
  "common.recentNotification": "مؤخر",
  "common.popularNotification": "شعبي",
  "common.trendingNotification": "رائج",
  "common.featuredNotification": "مميز",
  "common.recommendedNotification": "مستحسن",
  "common.suggestedNotification": "مقترح",
  "common.personalizedNotification": "مخصص",
  "common.customNotification": "مخصص",
  "common.defaultNotification": "افتراضي",
  "common.alertNotification": "تنبيه",
  "common.warningNotification": "تحذير",
  "common.errorNotification": "خطأ",
  "common.infoNotification": "معلومات",
  "common.successNotification": "نجاح",
  "common.notificationSound": "صوت الإشعار",
  "common.notificationVibration": "اهتزاز",
  "common.notificationLED": "LED",
  "common.notificationBadge": "شارة",
  "common.notificationBanner": "شعار",
  "common.notificationToast": "إشعار منبثق",
  "common.notificationDrawer": "درج",
  "common.notificationCenter": "مركز",
  "common.notificationInbox": "صندوق الوارد",
  "common.notificationArchive": "أرشفة",
  "common.notificationTrash": "سلة المهملات",
  "common.notificationSpam": "بريد مزعج",
  "common.notificationPromotions": "عروض ترويجية",
  "common.notificationSocial": "اجتماعي",
  "common.notificationUpdates": "تحديثات",
  "common.notificationForums": "منتديات",
  "common.notificationGroups": "مجموعات",
  "common.notificationChannels": "قنوات",
  "common.notificationThreads": "خيوط",
  "common.notificationMentions": "إشارات",
  "common.notificationReplies": "ردود",
  "common.notificationReactions": "تفاعلات",
  "common.notificationDirect": "مباشر",
  "common.notificationComments": "تعليقات",
  "common.notificationShares": "مشاركات",
  "common.notificationSaves": "حفظ",
  "common.notificationLikes": "إعجابات",
  "common.notificationFollows": "متابعات",
  "common.notificationInvites": "دعوات",
  "common.notificationReferrals": "إحالات",
  "common.notificationRewards": "مكافآت",
  "common.notificationAchievements": "إنجازات",
  "common.notificationBadges": "شارات",
  "common.notificationLevels": "مستويات",
  "common.notificationMilestones": "معالم",
  "common.notificationAnniversaries": "ذكريات سنوية",
  "common.notificationBirthdays": "أعياد ميلاد",
  "common.notificationHolidays": "عطل",
};

export const translations: Record<Locale, Translations> = { en, fr, ar };

export function t(locale: Locale, key: TranslationKey): string {
  return translations[locale]?.[key] ?? key;
}
