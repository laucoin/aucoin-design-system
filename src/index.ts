// Le chemin des icônes est posé avant tout composant : sans lui, Web Awesome irait sur le CDN de Font Awesome
export { setIconBasePath } from "./icons.js";

export {
	AdsAccordion,
	type AdsAccordionAppearance,
	type AdsAccordionIconPlacement,
	type AdsAccordionMode,
} from "./components/accordion/accordion.js";
export { AdsAccordionItem } from "./components/accordion-item/accordion-item.js";
export { AdsAvatar, type AdsAvatarShape, type AdsAvatarSize } from "./components/avatar/avatar.js";
export {
	AdsButton,
	type AdsButtonAppearance,
	type AdsButtonSize,
	type AdsButtonType,
	type AdsButtonVariant,
} from "./components/button/button.js";
export { AdsButtonGroup, type AdsButtonGroupOrientation } from "./components/button-group/button-group.js";
export { AdsColorPicker, type AdsColorFormat, type AdsColorSwatch } from "./components/color-picker/color-picker.js";
export { AdsCard, type AdsCardAppearance, type AdsCardOrientation } from "./components/card/card.js";
export { AdsCharacter, type AdsCharacterName } from "./components/character/character.js";
export { AdsCopyButton } from "./components/copy-button/copy-button.js";
export {
	AdsFileUpload,
	type AdsFileItem,
	type AdsFileStatus,
	type AdsRejectedFile,
	type AdsRejectionReason,
	type AdsTrackedFile,
} from "./components/file-upload/file-upload.js";
export { AdsDivider, type AdsDividerOrientation } from "./components/divider/divider.js";
export {
	AdsFormatBytes,
	type AdsFormatBytesDisplay,
	type AdsFormatBytesUnit,
} from "./components/format-bytes/format-bytes.js";
export { AdsFormatNumber, type AdsFormatNumberType } from "./components/format-number/format-number.js";
export { AdsIconButton } from "./components/icon-button/icon-button.js";
export { AdsIcon, type AdsIconVariant } from "./components/icon/icon.js";
export { AdsSpinner } from "./components/spinner/spinner.js";
export { AdsStat, type AdsStatTrend, type AdsStatVariant } from "./components/stat/stat.js";
export { AdsTable, type AdsTableAppearance } from "./components/table/table.js";
export { AdsTableCell, type AdsTableCellAlign } from "./components/table-cell/table-cell.js";
export { AdsTableRow } from "./components/table-row/table-row.js";
export { AdsTile } from "./components/tile/tile.js";
export { AdsTooltip, type AdsTooltipPlacement } from "./components/tooltip/tooltip.js";
export { AdsBadge, type AdsBadgeAppearance, type AdsBadgeVariant } from "./components/badge/badge.js";
export { AdsCallout, type AdsCalloutVariant } from "./components/callout/callout.js";
export { AdsDialog, type AdsDialogCloseSource } from "./components/dialog/dialog.js";
export { AdsDrawer, type AdsDrawerCloseSource, type AdsDrawerPlacement } from "./components/drawer/drawer.js";
export { AdsList, type AdsListAppearance } from "./components/list/list.js";
export { AdsListItem, type AdsListItemSize } from "./components/list-item/list-item.js";
export { AdsMenu, type AdsMenuPlacement, type AdsMenuSize } from "./components/menu/menu.js";
export { AdsMenuItem, type AdsMenuItemType, type AdsMenuItemVariant } from "./components/menu-item/menu-item.js";
export { AdsOtpInput, type AdsOtpInputType } from "./components/otp-input/otp-input.js";
export { AdsPopover, type AdsPopoverPlacement } from "./components/popover/popover.js";
export { AdsProgressBar, type AdsProgressBarVariant } from "./components/progress-bar/progress-bar.js";
export { AdsSlider } from "./components/slider/slider.js";
export { AdsSkeleton, type AdsSkeletonShape } from "./components/skeleton/skeleton.js";
export { AdsToast, type AdsToastPlacement } from "./components/toast/toast.js";
export { AdsToastItem, type AdsToastItemVariant } from "./components/toast-item/toast-item.js";
export { AdsTagInput } from "./components/tag-input/tag-input.js";
export { AdsTag, type AdsTagAppearance, type AdsTagSize, type AdsTagVariant } from "./components/tag/tag.js";
export { AdsCheckbox } from "./components/checkbox/checkbox.js";
export { AdsCheckboxGroup, type AdsCheckboxGroupOrientation } from "./components/checkbox-group/checkbox-group.js";
export { AdsFieldError } from "./components/field-error/field-error.js";
export { AdsInput, type AdsInputType } from "./components/input/input.js";
export { AdsNumberInput } from "./components/number-input/number-input.js";
export { AdsOption } from "./components/option/option.js";
export { AdsSelect } from "./components/select/select.js";
export { AdsRadio, type AdsRadioAppearance } from "./components/radio/radio.js";
export { AdsRating } from "./components/rating/rating.js";
export { AdsRadioGroup, type AdsRadioGroupOrientation } from "./components/radio-group/radio-group.js";
export { AdsSwitch } from "./components/switch/switch.js";
export { AdsTextarea, type AdsTextareaResize } from "./components/textarea/textarea.js";
export type { AdsFieldSize } from "./form-field.js";
export { AdsBreadcrumb } from "./components/breadcrumb/breadcrumb.js";
export { AdsBreadcrumbItem } from "./components/breadcrumb-item/breadcrumb-item.js";
export { AdsFooter } from "./components/footer/footer.js";
export { AdsNavGroup } from "./components/nav-group/nav-group.js";
export { AdsNavItem } from "./components/nav-item/nav-item.js";
export { AdsNavbar } from "./components/navbar/navbar.js";
export { AdsPageTitle } from "./components/page-title/page-title.js";
export { AdsPagination } from "./components/pagination/pagination.js";
export { AdsSidebar } from "./components/sidebar/sidebar.js";
export { AdsTab } from "./components/tab/tab.js";
export { AdsTabGroup } from "./components/tab-group/tab-group.js";
export { AdsTabPanel } from "./components/tab-panel/tab-panel.js";
export { AdsStep } from "./components/step/step.js";
export { AdsStepper } from "./components/stepper/stepper.js";
export {
	AdsFormatDate,
	type AdsFormatDateMonth,
	type AdsFormatDateNumber,
	type AdsFormatDateWeekday,
} from "./components/format-date/format-date.js";
export { AdsRelativeTime, type AdsRelativeTimeFormat } from "./components/relative-time/relative-time.js";
export { AdsFormatDuration, type AdsFormatDurationFormat } from "./components/format-duration/format-duration.js";
export { AdsCalendar } from "./components/calendar/calendar.js";
export { AdsTimePicker } from "./components/time-picker/time-picker.js";
export { AdsDateTimePicker } from "./components/date-time-picker/date-time-picker.js";
export { AdsDateTimeRangePicker } from "./components/date-time-range-picker/date-time-range-picker.js";
export { AdsDurationPicker } from "./components/duration-picker/duration-picker.js";
export { AdsTimeline, type AdsTimelineRange, type AdsTimelineVariant } from "./components/timeline/timeline.js";
export { AdsTree } from "./components/tree/tree.js";
export { AdsTreeItem, type AdsTreeSelection } from "./components/tree-item/tree-item.js";
export { AdsCarousel } from "./components/carousel/carousel.js";
export { AdsCarouselItem } from "./components/carousel-item/carousel-item.js";
export { AdsComparison } from "./components/comparison/comparison.js";
export { AdsZoomableFrame } from "./components/zoomable-frame/zoomable-frame.js";
export { AdsQrCode } from "./components/qr-code/qr-code.js";
export { AdsScroller } from "./components/scroller/scroller.js";
export { AdsSplitPanel } from "./components/split-panel/split-panel.js";
export { AdsAnimation } from "./components/animation/animation.js";
