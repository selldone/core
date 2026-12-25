/*
 * Copyright (c) 2023. Selldone® Business OS™
 *
 * Author: M.Pajuhaan
 * Web: https://selldone.com
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 *
 * All rights reserved. In the weave of time, where traditions and innovations intermingle, this content was crafted.
 * From the essence of thought, through the corridors of creativity, each word, and sentiment has been molded.
 * Not just to exist, but to inspire. Like an artist's stroke or a sculptor's chisel, every nuance is deliberate.
 * Our journey is not just about reaching a destination, but about creating a masterpiece.
 * Tread carefully, for you're treading on dreams.
 */

import {BusinessModel} from "./BusinessModel";
import {Shop} from "../../models/shop/shop.model";
import {AgencyClient} from "../../models/agency/agency-client.model";
import {Agency} from "../../models/agency/agency.model";
import {AgencyPlan} from "../../models/agency/agency-plan.model";
import {Domain} from "../../models/shop/domain/domain.model";

import freeIcon from "./assets/license/free.svg";
import startupIcon from "./assets/license/startup.svg";
import companyIcon from "./assets/license/company.svg";
import enterpriseIcon from "./assets/license/enterprise.svg";

export const ShopLicense = {
  // wage_factor: wage_factor*gateway wage percent!             wage_percent: default payment wage of selldone!
  FREE: {
    code: "FREE",
    name: "global.license.free",
    wage_percent: 2,
    wage_factor: 1,
    icon: freeIcon,
    quota_multiple: 1, // Multiple of quota
  },
  STARTUP: {
    code: "STARTUP",
    name: "global.license.startup",
    wage_percent: 1.5,
    wage_factor: 0.75,
    icon: startupIcon,
    quota_multiple: 2, // Multiple of quota
  },
  COMPANY: {
    code: "COMPANY",
    name: "global.license.company",
    wage_percent: 1,
    wage_factor: 0.5,
    icon: companyIcon,
    quota_multiple: 3, // Multiple of quota
  },
  ENTERPRISE: {
    code: "ENTERPRISE",
    name: "global.license.enterprise",
    wage_percent: 0.5,
    wage_factor: 0.25,
    icon: enterpriseIcon,
    quota_multiple: 10, // Multiple of quota
  },
};

export const ShopLicenseLimits = {
  FREE: {
    domains: 1,
    "discount-codes": 3,
    coupons: 3,
    offers: 3,
    "gift-card-types": 1,
    campaigns: 2,
    affiliates: 2,
    emails: 2,
    lotteries: 7,
    "transportation-persons": 2,
    "importing-que": 50,
    "importing-que-batch-size": 10,
    reselling: true,
    "drop-shipping": false,
    "max-file-size": 20 /*MB*/,
    capacity: 1000 /*MB*/,
    /** Free storage, and free downloads for 30 days, of the files the shop sells. They do not use the capacity. */
    "file-disk": 100 /*MB*/,
    "file-transfer": 1024 /*MB*/,
    staff: 1,
    /** Days every shop log keeps entries: staff activity, SMS and email delivery logs (24 hours on Free). */
    log_retention_days: 1,
    community: false,
    "connects-count": 1,
    marketplace: false,
    "tax-profiles": 5,
    cashback: 3,
    thresholdings: 5,
    product_video_limit: 0, // Max number of videos per product
    "custom-fonts": 1,
  },

  STARTUP: {
    domains: 1,
    "discount-codes": 10,
    coupons: 10,
    offers: 10,
    "gift-card-types": 10,
    campaigns: 10,
    affiliates: 10,
    emails: 10,
    lotteries: 24,
    "transportation-persons": 10,
    "importing-que": 200,
    "importing-que-batch-size": 50,
    reselling: true,
    "drop-shipping": false,
    "max-file-size": 250 /*MB*/,
    capacity: 10000 /*MB*/,
    "file-disk": 250 /*MB*/,
    "file-transfer": 2560 /*MB*/,
    staff: 5,
    log_retention_days: 7,
    community: false,
    "connects-count": 5,
    marketplace: false,
    "tax-profiles": 10,
    cashback: 10,
    thresholdings: 10,
    product_video_limit: 1,
    "custom-fonts": 2,

  },

  COMPANY: {
    domains: 5,
    "discount-codes": 50,
    coupons: 50,
    offers: 50,
    "gift-card-types": 50,
    campaigns: 50,
    affiliates: 100,
    emails: 100,
    lotteries: 48,
    "transportation-persons": 50,
    "importing-que": 1000,
    "importing-que-batch-size": 100,
    reselling: true,
    "drop-shipping": false,
    "max-file-size": 1000 /*MB*/,
    capacity: 100000 /*MB*/,
    "file-disk": 500 /*MB*/,
    "file-transfer": 5120 /*MB*/,
    staff: 20,
    log_retention_days: 14,
    community: false,
    "connects-count": 10,
    marketplace: false,
    "tax-profiles": 20,
    cashback: 50,
    thresholdings: 20,
    product_video_limit: 2,
    "custom-fonts": 4,

  },

  ENTERPRISE: {
    domains: 9999, // 9999 = Infinite!
    "discount-codes": 1000,
    coupons: 1000,
    offers: 1000,
    "gift-card-types": 1000,
    campaigns: 1000,
    affiliates: 1000,
    emails: 1000,
    lotteries: 120,
    "transportation-persons": 200,
    "importing-que": 15000,
    "importing-que-batch-size": 200,
    reselling: true,
    "drop-shipping": true,
    "max-file-size": 2000 /*MB*/,
    capacity: 300000 /*MB*/,
    "file-disk": 1024 /*MB*/,
    "file-transfer": 10240 /*MB*/,
    staff: 9999, // 9999 = Infinite!
    log_retention_days: 30,
    community: true,
    "connects-count": 100,
    marketplace: true,
    "tax-profiles": 100,
    cashback: 1000,
    thresholdings: 100,
    product_video_limit: 3,
    "custom-fonts": 10,

  },
};

/** What files for sale cost above the free amounts, only with Extended storage on. Same as ProductFileUsage and ProductFileBill in the Backend. */
export const DigitalFilesPrice = {
  storage_usd: 0.1, // Per GB for 30 days
  download_usd: 0.25, // Per GB
  min_charge_usd: 1, // A smaller bill moves to the next one
  early_charge_usd: 50, // Charged before the period ends
};

export class Eligible {
  //――――――――――――――――――― Domain ――――――――――――――――――
  static CanAddNewDomain(shop: Shop & { domains: Domain[] }) {
    const limit = this.DomainsLimit(shop);
    return shop.domains.length < limit;
  }

  static CanEditDomain(shop: Shop & { domains: Domain[] }, domain_id: number) {
    const domain_index = shop.domains.findIndex((it) => it.id === domain_id);

    const limit = this.DomainsLimit(shop);
    return shop.domains.length <= limit || domain_index < limit;
  }

  static DomainsLimit(
    shop: Shop & {
      agency_client?: AgencyClient & { agency?: Agency; plan?: AgencyPlan };
    },
  ) {
    // Default plan limit:
    let limit = ShopLicenseLimits[shop.license!].domains;
    // Override limit by partners plans:
    // Match PHP: a stored "0" keeps the default license limit.
    const partnerLimit = Number(shop.agency_client?.plan?.domains);
    if (shop.agency_client?.agency && partnerLimit) {
      limit = partnerLimit;
    }
    return limit;
  }

  //――――――――――――――――――― Staff ――――――――――――――――――
  static CanAddNewStaff(shop: Shop, staff_count: number) {
    const limit = this.StaffLimit(shop);
    return staff_count < limit;
  }

  static CanEditStaff(shop: Shop, staff_count: number) {
    const limit = this.StaffLimit(shop);
    return staff_count <= limit;
  }

  static StaffLimit(
    shop: Shop & {
      agency_client?: AgencyClient & { agency?: Agency; plan?: AgencyPlan };
    },
  ) {
    // Default plan limit:
    let limit = ShopLicenseLimits[shop.license!].staff;
    // Override limit by partners plans:
    if (
      shop.agency_client &&
      shop.agency_client.agency &&
      shop.agency_client.plan &&
      shop.agency_client.plan.staff /*null: default mode!*/
    ) {
      limit = shop.agency_client.plan.staff;
    }
    return limit;
  }

  //――――――――――――――――――― DiscountCode ――――――――――――――――――
  static CanAddNewDiscountCode(shop: Shop, discount_codes_count: number) {
    return (
      discount_codes_count < ShopLicenseLimits[shop.license!]["discount-codes"]
    );
  }

  static CanEditDiscountCode(shop: Shop, discount_codes_count: number) {
    return (
      discount_codes_count <= ShopLicenseLimits[shop.license!]["discount-codes"]
    );
  }

  //――――――――――――――――――― Coupon ――――――――――――――――――
  static CanAddNewCoupon(shop: Shop, coupons_count: number) {
    return coupons_count < ShopLicenseLimits[shop.license!].coupons;
  }

  static CanEditCoupon(shop: Shop, coupons_count: number) {
    return coupons_count <= ShopLicenseLimits[shop.license!].coupons;
  }

  //――――――――――――――――――― Offer ――――――――――――――――――
  static CanAddNewOffer(shop: Shop, offers_count: number) {
    return offers_count < ShopLicenseLimits[shop.license!].offers;
  }

  static CanEditOffer(shop: Shop, offers_count: number) {
    return offers_count <= ShopLicenseLimits[shop.license!].offers;
  }

  //――――――――――――――――――― GiftCard ――――――――――――――――――
  static CanAddNewGiftCardType(shop: Shop, gift_card_types_count: number) {
    return (
      gift_card_types_count <
      ShopLicenseLimits[shop.license!]["gift-card-types"]
    );
  }

  static CanEditGiftCardType(shop: Shop, gift_card_types_count: number) {
    return (
      gift_card_types_count <=
      ShopLicenseLimits[shop.license!]["gift-card-types"]
    );
  }


  //――――――――――――――――――― Thresholding ――――――――――――――――――
  static CanAddNewThresholding(shop: Shop, thresholdings_count: number) {
    return (
        thresholdings_count < ShopLicenseLimits[shop.license!]["thresholdings"]
    );
  }

  static CanEditThresholding(shop: Shop, thresholdings_count: number) {
    return (
        thresholdings_count <= ShopLicenseLimits[shop.license!]["thresholdings"]
    );
  }




  //――――――――――――――――――― Campaign ――――――――――――――――――
  static CanAddNewCampaign(shop: Shop, campaigns_count: number) {
    return campaigns_count < ShopLicenseLimits[shop.license!].campaigns;
  }

  static CanEditCampaign(shop: Shop, campaigns_count: number) {
    return campaigns_count <= ShopLicenseLimits[shop.license!].campaigns;
  }

  //――――――――――――――――――― Affiliate ――――――――――――――――――
  static CanAddNewAffiliate(shop: Shop, affiliates_count: number) {
    return affiliates_count < ShopLicenseLimits[shop.license!].affiliates;
  }

  static CanEditAffiliate(shop: Shop, affiliates_count: number) {
    return affiliates_count <= ShopLicenseLimits[shop.license!].affiliates;
  }

  //――――――――――――――――――― Email ――――――――――――――――――
  static CanAddNewEmail(shop: Shop, emails_count: number) {
    return emails_count < ShopLicenseLimits[shop.license!].emails;
  }

  static CanEditEmail(shop: Shop, emails_count: number) {
    return emails_count <= ShopLicenseLimits[shop.license!].emails;
  }

  //――――――――――――――――――― Product > 3D AR ――――――――――――――――――
  static CanAdd3DModel(shop: Shop) {
    return shop.license !== ShopLicense.FREE.code;
  }

  //――――――――――――――――――― Lottery ――――――――――――――――――
  static CanAddNewLottery(shop: Shop, lotteries_count: number) {
    return lotteries_count < ShopLicenseLimits[shop.license!].lotteries;
  }

  static CanEditLottery(shop: Shop, lotteries_count: number) {
    return lotteries_count <= ShopLicenseLimits[shop.license!].lotteries;
  }

  //――――――――――――――――――― Transportation Person ――――――――――――――――――
  static CanAddNewTransportationPerson(
    shop: Shop,
    transportation_persons_count: number,
  ) {
    return (
      transportation_persons_count <
      ShopLicenseLimits[shop.license!]["transportation-persons"]
    );
  }

  static CanEditTransportationPerson(
    shop: Shop,
    transportation_persons_count: number,
  ) {
    return (
      transportation_persons_count <=
      ShopLicenseLimits[shop.license!]["transportation-persons"]
    );
  }

  //――――――――――――――――――― Import Que Limit ――――――――――――――――――
  static getImportQueLimit(shop: Shop) {
    return ShopLicenseLimits[shop.license!]["importing-que"];
  }

  static getMaxImportProductsBatchSize(shop: Shop) {
    return ShopLicenseLimits[shop.license!]["importing-que-batch-size"];
  }

  //――――――――――――――――――― Drop Shipping ――――――――――――――――――
  static CanDropShip(shop: Shop) {
    return (
      shop.drop_shipping &&
      ShopLicenseLimits[shop.license!]["drop-shipping"] &&
      shop.model === BusinessModel.WHOLESALER.code
    );
  }

  static CanReselling(shop: Shop) {
    return ShopLicenseLimits[shop.license!]["reselling"];
  }

  //――――――――――――――――――― File Sell ――――――――――――――――――
  static GetFileUploadLimitMB(shop: Shop) {
    return ShopLicenseLimits[shop.license!]["max-file-size"];
  }

  static GetMaxCapacityMB(shop: Shop) {
    return ShopLicenseLimits[shop.license!]["capacity"];
  }

  //――――――――――――――――――― 🦠 Connect ――――――――――――――――――
  static CanAddNewConnect(shop: Shop, connects_count: number) {
    return connects_count < ShopLicenseLimits[shop.license!]["connects-count"];
  }

  //――――――――――――――――――― Tax Profiles ――――――――――――――――――
  static CanAddTaxProfile(shop: Shop, profiles_count: number) {
    return profiles_count < ShopLicenseLimits[shop.license!]["tax-profiles"];
  }

  static GetTaxProfilesLimit(shop: Shop) {
    return ShopLicenseLimits[shop.license!]["tax-profiles"];
  }

  //――――――――――――――――――― Cashback ――――――――――――――――――
  static CanAddNewCashback(shop: Shop, cashbacks_count: number) {
    return cashbacks_count < ShopLicenseLimits[shop.license!].cashback;
  }

  static CanEditCashback(shop: Shop, cashbacks_count: number) {
    return cashbacks_count <= ShopLicenseLimits[shop.license!].cashback;
  }

  //――――――――――――――――――― Product Videos ――――――――――――――――――
  static MaxUploadVideosForProduct(shop: Shop) {
    return ShopLicenseLimits[shop.license!]["product_video_limit"]

  }



}
