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

import {ProductType} from "../product/ProductType";

/**
 * Defines the structure for notification type.
 */
interface INotificationType {
  code: string;
  /** Translation key, or null for the original message. A type with several messages picks its key. */
  title: string | null | ((notification: any) => string);
  description: string;
  icon: string;
  to?: (notification: any) => any | null; // Replace any with appropriate type
  color: string;
}

/**
 * Represents a new product notification.
 */
const NEW_PRODUCT: INotificationType = {
  code: "NEW_PRODUCT",
  title: "notification_repository_menu.types.product_title",
  description: "notification_repository_menu.types.product_description",
  icon: "library_add",
  to: (notification) => {
    const date = notification.created_at?.convertToLocalDate();
    const shop = notification.data?.shop;
    if (!shop) return null;

    return {
      name: "BPageShopProductsList",
      params: { shop_id: shop.id },
      query: {
        search: `new~${date.setStart().toISOString()}~${date
          .setEnd()
          .toISOString()}` /*Return for only this day!*/,
      },
    };
  },
  color: "#8BC34A",
};
/**
 * Represents a new category notification.
 */
const NEW_CATEGORY: INotificationType = {
  code: "NEW_CATEGORY",
  title: "notification_repository_menu.types.category_title",
  description: "notification_repository_menu.types.category_description",
  icon: "create_new_folder",
  color: "#1976D2",
};
/**
 * Represents a mention in a note notification.
 */
const MENTION_NOTE: INotificationType = {
  code: "MENTION_NOTE",
  title: null, // Show original message!
  description: "notification_repository_menu.types.note_description",
  icon: "sticky_note_2",
  to: (notification) => {
    const shop = notification.data?.shop;
    if (!shop) return null;
    return notification.data?.note?.target_type === "product"
      ? {
          name: "BPageProductDashboard",
          params: {
            shop_id: shop.id,
            product_id: notification.data.note.target_id,
          },
          query: { element_id: notification.data.note.element_id },
        }
      : notification.data?.note?.target_type === "page"
        ? {
            name: "BPageLandingEditor",
            params: {
              shop_id: shop.id,
              page_id: notification.data.note.target_id,
            },
            query: { element_id: notification.data.note.element_id },
          }
        : notification.data?.note?.target_type === "popup"
          ? {
              name: "BPagePopup",
              params: {
                shop_id: shop.id,
                popup_id: notification.data.note.target_id,
              },
              query: { element_id: notification.data.note.element_id },
            }
          : null;
  },
  color: "#FFA000",
};
/**
 * Represents a mention in a timeline notification.
 */
const MENTION_TIMELINE: INotificationType = {
  code: "MENTION_TIMELINE",
  title: null, // Show original message!
  description:
    "notification_repository_menu.types.timeline_description",
  icon: "shopping_bag",
  to: (notification) => {
    const basket = notification.data?.basket;
    const shop = notification.data?.shop;
    if (!basket || !shop) return null;
    const name =
      basket.type === ProductType.PHYSICAL.code
        ? "BPageOrderPhysicalTimeline"
        : basket.type === ProductType.VIRTUAL.code
          ? "BPageOrderVirtualTimeline"
          : basket.type === ProductType.FILE.code
            ? "ShopProcessCenterFileOrderPage_Timeline"
            : basket.type === ProductType.SERVICE.code
              ? "BPageOrderServiceTimeline"
              : basket.type === ProductType.SUBSCRIPTION.code
                ? "BPageOrderSubscriptionTimeline"
                : basket.type === "AVO"
                  ? "BPageOrderAvocadoTimeline"
                  : basket.type === "HYP"
                    ? "BPageOrderHyperTimeline"
                    : basket.type === "POS"
                      ? "BPageOrderPosTimeline"
                      : basket.type === "FUL"
                        ? "BPageOrderFulfillmentTimeline"
                        : null;
    return { name: name, params: { shop_id: shop.id, basket_id: basket.id } };
  },
  color: "#303F9F",
};

/**
 * Storage, downloads or bill of the shop's digital files. `data.kind` says what happened.
 */
const DIGITAL_FILES: INotificationType = {
  code: "DIGITAL_FILES",
  title: (notification) =>
    `notification_repository_menu.types.digital_files.${notification.data?.kind || "other"}`,
  description: "notification_repository_menu.types.digital_files_description",
  icon: "file_copy",
  to: (notification) => {
    const shop = notification.data?.shop;
    if (!shop) return null;
    return { name: "BPageShopSettingDigitalFiles", params: { shop_id: shop.id } };
  },
  color: "#0061E0",
};

/**
 * Aggregates all notification types into one constant for easy access.
 */
export const NotificationRepositoryType = {
  NEW_PRODUCT,
  NEW_CATEGORY,
  MENTION_NOTE,
  MENTION_TIMELINE,
  DIGITAL_FILES,
};
