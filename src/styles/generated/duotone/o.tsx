import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  OIconLight,
  OIconRegular,
  OIconThin,
  OarIconDefault,
  OarIconLight,
  OarIconRegular,
  OarIconThin,
  OarsIconDefault,
  OarsIconLight,
  OarsIconRegular,
  OarsIconThin,
  ObjectExcludeIconDefault,
  ObjectExcludeIconLight,
  ObjectExcludeIconRegular,
  ObjectExcludeIconThin,
  ObjectGroupIconDefault,
  ObjectGroupIconLight,
  ObjectGroupIconRegular,
  ObjectGroupIconThin,
  ObjectIntersectIconDefault,
  ObjectIntersectIconLight,
  ObjectIntersectIconRegular,
  ObjectIntersectIconThin,
  ObjectSubtractIconDefault,
  ObjectSubtractIconLight,
  ObjectSubtractIconRegular,
  ObjectSubtractIconThin,
  ObjectUngroupIconDefault,
  ObjectUngroupIconLight,
  ObjectUngroupIconRegular,
  ObjectUngroupIconThin,
  ObjectUnionIconDefault,
  ObjectUnionIconLight,
  ObjectUnionIconRegular,
  ObjectUnionIconThin,
  ObjectsAlignBottomIconDefault,
  ObjectsAlignBottomIconLight,
  ObjectsAlignBottomIconRegular,
  ObjectsAlignBottomIconThin,
  ObjectsAlignCenterHorizontalIconDefault,
  ObjectsAlignCenterHorizontalIconLight,
  ObjectsAlignCenterHorizontalIconRegular,
  ObjectsAlignCenterHorizontalIconThin,
  ObjectsAlignCenterVerticalIconDefault,
  ObjectsAlignCenterVerticalIconLight,
  ObjectsAlignCenterVerticalIconRegular,
  ObjectsAlignCenterVerticalIconThin,
  ObjectsAlignLeftIconDefault,
  ObjectsAlignLeftIconLight,
  ObjectsAlignLeftIconRegular,
  ObjectsAlignLeftIconThin,
  ObjectsAlignRightIconDefault,
  ObjectsAlignRightIconLight,
  ObjectsAlignRightIconRegular,
  ObjectsAlignRightIconThin,
  ObjectsAlignTopIconDefault,
  ObjectsAlignTopIconLight,
  ObjectsAlignTopIconRegular,
  ObjectsAlignTopIconThin,
  ObjectsColumnIconDefault,
  ObjectsColumnIconLight,
  ObjectsColumnIconRegular,
  ObjectsColumnIconThin,
  OctagonIconLight,
  OctagonIconRegular,
  OctagonIconThin,
  OctagonCheckIconDefault,
  OctagonCheckIconLight,
  OctagonCheckIconRegular,
  OctagonCheckIconThin,
  OctagonDivideIconDefault,
  OctagonDivideIconLight,
  OctagonDivideIconRegular,
  OctagonDivideIconThin,
  OctagonEqualsIconDefault,
  OctagonEqualsIconLight,
  OctagonEqualsIconRegular,
  OctagonEqualsIconThin,
  OctagonExclamationIconDefault,
  OctagonExclamationIconLight,
  OctagonExclamationIconRegular,
  OctagonExclamationIconThin,
  OctagonPlusIconDefault,
  OctagonPlusIconLight,
  OctagonPlusIconRegular,
  OctagonPlusIconThin,
  OctagonXmarkIconDefault,
  OctagonXmarkIconLight,
  OctagonXmarkIconRegular,
  OctagonXmarkIconThin,
  OctopusIconDefault,
  OctopusIconLight,
  OctopusIconRegular,
  OctopusIconThin,
  OilCanIconDefault,
  OilCanIconLight,
  OilCanIconRegular,
  OilCanIconThin,
  OilCanDripIconDefault,
  OilCanDripIconLight,
  OilCanDripIconRegular,
  OilCanDripIconThin,
  OilTempIconDefault,
  OilTempIconLight,
  OilTempIconRegular,
  OilTempIconThin,
  OilWellIconDefault,
  OilWellIconLight,
  OilWellIconRegular,
  OilWellIconThin,
  OliveIconDefault,
  OliveIconLight,
  OliveIconRegular,
  OliveIconThin,
  OliveBranchIconDefault,
  OliveBranchIconLight,
  OliveBranchIconRegular,
  OliveBranchIconThin,
  OmIconDefault,
  OmIconLight,
  OmIconRegular,
  OmIconThin,
  OmegaIconLight,
  OmegaIconRegular,
  OmegaIconThin,
  OnionIconDefault,
  OnionIconLight,
  OnionIconRegular,
  OnionIconThin,
  OpenCaptioningIconDefault,
  OpenCaptioningIconLight,
  OpenCaptioningIconRegular,
  OpenCaptioningIconThin,
  OpossumIconDefault,
  OpossumIconLight,
  OpossumIconRegular,
  OpossumIconThin,
  OptionIconDefault,
  OptionIconLight,
  OptionIconRegular,
  OptionIconThin,
  OrnamentIconDefault,
  OrnamentIconLight,
  OrnamentIconRegular,
  OrnamentIconThin,
  OtterIconDefault,
  OtterIconLight,
  OtterIconRegular,
  OtterIconThin,
  OutletIconDefault,
  OutletIconLight,
  OutletIconRegular,
  OutletIconThin,
  OvenIconDefault,
  OvenIconLight,
  OvenIconRegular,
  OvenIconThin,
  OverlineIconDefault,
  OverlineIconLight,
  OverlineIconRegular,
  OverlineIconThin,
  OwlIconDefault,
  OwlIconLight,
  OwlIconRegular,
  OwlIconThin,
} from "../../../icons/static/duotone/o.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const OVariants = {
  "light": OIconLight,
  "regular": OIconRegular,
  "thin": OIconThin,
};

export const OIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = OVariants[variant as keyof typeof OVariants]
      ?? OVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use OIcon instead. */
export { OIcon as O };

const OarVariants = {
  "default": OarIconDefault,
  "light": OarIconLight,
  "regular": OarIconRegular,
  "thin": OarIconThin,
};

export const OarIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = OarVariants[variant as keyof typeof OarVariants]
      ?? OarVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use OarIcon instead. */
export { OarIcon as Oar };

const OarsVariants = {
  "default": OarsIconDefault,
  "light": OarsIconLight,
  "regular": OarsIconRegular,
  "thin": OarsIconThin,
};

export const OarsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = OarsVariants[variant as keyof typeof OarsVariants]
      ?? OarsVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use OarsIcon instead. */
export { OarsIcon as Oars };

const ObjectExcludeVariants = {
  "default": ObjectExcludeIconDefault,
  "light": ObjectExcludeIconLight,
  "regular": ObjectExcludeIconRegular,
  "thin": ObjectExcludeIconThin,
};

export const ObjectExcludeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ObjectExcludeVariants[variant as keyof typeof ObjectExcludeVariants]
      ?? ObjectExcludeVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ObjectExcludeIcon instead. */
export { ObjectExcludeIcon as ObjectExclude };

const ObjectGroupVariants = {
  "default": ObjectGroupIconDefault,
  "light": ObjectGroupIconLight,
  "regular": ObjectGroupIconRegular,
  "thin": ObjectGroupIconThin,
};

export const ObjectGroupIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ObjectGroupVariants[variant as keyof typeof ObjectGroupVariants]
      ?? ObjectGroupVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ObjectGroupIcon instead. */
export { ObjectGroupIcon as ObjectGroup };

const ObjectIntersectVariants = {
  "default": ObjectIntersectIconDefault,
  "light": ObjectIntersectIconLight,
  "regular": ObjectIntersectIconRegular,
  "thin": ObjectIntersectIconThin,
};

export const ObjectIntersectIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ObjectIntersectVariants[variant as keyof typeof ObjectIntersectVariants]
      ?? ObjectIntersectVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ObjectIntersectIcon instead. */
export { ObjectIntersectIcon as ObjectIntersect };

const ObjectSubtractVariants = {
  "default": ObjectSubtractIconDefault,
  "light": ObjectSubtractIconLight,
  "regular": ObjectSubtractIconRegular,
  "thin": ObjectSubtractIconThin,
};

export const ObjectSubtractIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ObjectSubtractVariants[variant as keyof typeof ObjectSubtractVariants]
      ?? ObjectSubtractVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ObjectSubtractIcon instead. */
export { ObjectSubtractIcon as ObjectSubtract };

const ObjectUngroupVariants = {
  "default": ObjectUngroupIconDefault,
  "light": ObjectUngroupIconLight,
  "regular": ObjectUngroupIconRegular,
  "thin": ObjectUngroupIconThin,
};

export const ObjectUngroupIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ObjectUngroupVariants[variant as keyof typeof ObjectUngroupVariants]
      ?? ObjectUngroupVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ObjectUngroupIcon instead. */
export { ObjectUngroupIcon as ObjectUngroup };

const ObjectUnionVariants = {
  "default": ObjectUnionIconDefault,
  "light": ObjectUnionIconLight,
  "regular": ObjectUnionIconRegular,
  "thin": ObjectUnionIconThin,
};

export const ObjectUnionIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ObjectUnionVariants[variant as keyof typeof ObjectUnionVariants]
      ?? ObjectUnionVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ObjectUnionIcon instead. */
export { ObjectUnionIcon as ObjectUnion };

const ObjectsAlignBottomVariants = {
  "default": ObjectsAlignBottomIconDefault,
  "light": ObjectsAlignBottomIconLight,
  "regular": ObjectsAlignBottomIconRegular,
  "thin": ObjectsAlignBottomIconThin,
};

export const ObjectsAlignBottomIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ObjectsAlignBottomVariants[variant as keyof typeof ObjectsAlignBottomVariants]
      ?? ObjectsAlignBottomVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ObjectsAlignBottomIcon instead. */
export { ObjectsAlignBottomIcon as ObjectsAlignBottom };

const ObjectsAlignCenterHorizontalVariants = {
  "default": ObjectsAlignCenterHorizontalIconDefault,
  "light": ObjectsAlignCenterHorizontalIconLight,
  "regular": ObjectsAlignCenterHorizontalIconRegular,
  "thin": ObjectsAlignCenterHorizontalIconThin,
};

export const ObjectsAlignCenterHorizontalIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ObjectsAlignCenterHorizontalVariants[variant as keyof typeof ObjectsAlignCenterHorizontalVariants]
      ?? ObjectsAlignCenterHorizontalVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ObjectsAlignCenterHorizontalIcon instead. */
export { ObjectsAlignCenterHorizontalIcon as ObjectsAlignCenterHorizontal };

const ObjectsAlignCenterVerticalVariants = {
  "default": ObjectsAlignCenterVerticalIconDefault,
  "light": ObjectsAlignCenterVerticalIconLight,
  "regular": ObjectsAlignCenterVerticalIconRegular,
  "thin": ObjectsAlignCenterVerticalIconThin,
};

export const ObjectsAlignCenterVerticalIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ObjectsAlignCenterVerticalVariants[variant as keyof typeof ObjectsAlignCenterVerticalVariants]
      ?? ObjectsAlignCenterVerticalVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ObjectsAlignCenterVerticalIcon instead. */
export { ObjectsAlignCenterVerticalIcon as ObjectsAlignCenterVertical };

const ObjectsAlignLeftVariants = {
  "default": ObjectsAlignLeftIconDefault,
  "light": ObjectsAlignLeftIconLight,
  "regular": ObjectsAlignLeftIconRegular,
  "thin": ObjectsAlignLeftIconThin,
};

export const ObjectsAlignLeftIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ObjectsAlignLeftVariants[variant as keyof typeof ObjectsAlignLeftVariants]
      ?? ObjectsAlignLeftVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ObjectsAlignLeftIcon instead. */
export { ObjectsAlignLeftIcon as ObjectsAlignLeft };

const ObjectsAlignRightVariants = {
  "default": ObjectsAlignRightIconDefault,
  "light": ObjectsAlignRightIconLight,
  "regular": ObjectsAlignRightIconRegular,
  "thin": ObjectsAlignRightIconThin,
};

export const ObjectsAlignRightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ObjectsAlignRightVariants[variant as keyof typeof ObjectsAlignRightVariants]
      ?? ObjectsAlignRightVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ObjectsAlignRightIcon instead. */
export { ObjectsAlignRightIcon as ObjectsAlignRight };

const ObjectsAlignTopVariants = {
  "default": ObjectsAlignTopIconDefault,
  "light": ObjectsAlignTopIconLight,
  "regular": ObjectsAlignTopIconRegular,
  "thin": ObjectsAlignTopIconThin,
};

export const ObjectsAlignTopIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ObjectsAlignTopVariants[variant as keyof typeof ObjectsAlignTopVariants]
      ?? ObjectsAlignTopVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ObjectsAlignTopIcon instead. */
export { ObjectsAlignTopIcon as ObjectsAlignTop };

const ObjectsColumnVariants = {
  "default": ObjectsColumnIconDefault,
  "light": ObjectsColumnIconLight,
  "regular": ObjectsColumnIconRegular,
  "thin": ObjectsColumnIconThin,
};

export const ObjectsColumnIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ObjectsColumnVariants[variant as keyof typeof ObjectsColumnVariants]
      ?? ObjectsColumnVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ObjectsColumnIcon instead. */
export { ObjectsColumnIcon as ObjectsColumn };

const OctagonVariants = {
  "light": OctagonIconLight,
  "regular": OctagonIconRegular,
  "thin": OctagonIconThin,
};

export const OctagonIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = OctagonVariants[variant as keyof typeof OctagonVariants]
      ?? OctagonVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use OctagonIcon instead. */
export { OctagonIcon as Octagon };

const OctagonCheckVariants = {
  "default": OctagonCheckIconDefault,
  "light": OctagonCheckIconLight,
  "regular": OctagonCheckIconRegular,
  "thin": OctagonCheckIconThin,
};

export const OctagonCheckIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = OctagonCheckVariants[variant as keyof typeof OctagonCheckVariants]
      ?? OctagonCheckVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use OctagonCheckIcon instead. */
export { OctagonCheckIcon as OctagonCheck };

const OctagonDivideVariants = {
  "default": OctagonDivideIconDefault,
  "light": OctagonDivideIconLight,
  "regular": OctagonDivideIconRegular,
  "thin": OctagonDivideIconThin,
};

export const OctagonDivideIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = OctagonDivideVariants[variant as keyof typeof OctagonDivideVariants]
      ?? OctagonDivideVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use OctagonDivideIcon instead. */
export { OctagonDivideIcon as OctagonDivide };

const OctagonEqualsVariants = {
  "default": OctagonEqualsIconDefault,
  "light": OctagonEqualsIconLight,
  "regular": OctagonEqualsIconRegular,
  "thin": OctagonEqualsIconThin,
};

export const OctagonEqualsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = OctagonEqualsVariants[variant as keyof typeof OctagonEqualsVariants]
      ?? OctagonEqualsVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use OctagonEqualsIcon instead. */
export { OctagonEqualsIcon as OctagonEquals };

const OctagonExclamationVariants = {
  "default": OctagonExclamationIconDefault,
  "light": OctagonExclamationIconLight,
  "regular": OctagonExclamationIconRegular,
  "thin": OctagonExclamationIconThin,
};

export const OctagonExclamationIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = OctagonExclamationVariants[variant as keyof typeof OctagonExclamationVariants]
      ?? OctagonExclamationVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use OctagonExclamationIcon instead. */
export { OctagonExclamationIcon as OctagonExclamation };

const OctagonPlusVariants = {
  "default": OctagonPlusIconDefault,
  "light": OctagonPlusIconLight,
  "regular": OctagonPlusIconRegular,
  "thin": OctagonPlusIconThin,
};

export const OctagonPlusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = OctagonPlusVariants[variant as keyof typeof OctagonPlusVariants]
      ?? OctagonPlusVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use OctagonPlusIcon instead. */
export { OctagonPlusIcon as OctagonPlus };

const OctagonXmarkVariants = {
  "default": OctagonXmarkIconDefault,
  "light": OctagonXmarkIconLight,
  "regular": OctagonXmarkIconRegular,
  "thin": OctagonXmarkIconThin,
};

export const OctagonXmarkIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = OctagonXmarkVariants[variant as keyof typeof OctagonXmarkVariants]
      ?? OctagonXmarkVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use OctagonXmarkIcon instead. */
export { OctagonXmarkIcon as OctagonXmark };

const OctopusVariants = {
  "default": OctopusIconDefault,
  "light": OctopusIconLight,
  "regular": OctopusIconRegular,
  "thin": OctopusIconThin,
};

export const OctopusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = OctopusVariants[variant as keyof typeof OctopusVariants]
      ?? OctopusVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use OctopusIcon instead. */
export { OctopusIcon as Octopus };

const OilCanVariants = {
  "default": OilCanIconDefault,
  "light": OilCanIconLight,
  "regular": OilCanIconRegular,
  "thin": OilCanIconThin,
};

export const OilCanIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = OilCanVariants[variant as keyof typeof OilCanVariants]
      ?? OilCanVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use OilCanIcon instead. */
export { OilCanIcon as OilCan };

const OilCanDripVariants = {
  "default": OilCanDripIconDefault,
  "light": OilCanDripIconLight,
  "regular": OilCanDripIconRegular,
  "thin": OilCanDripIconThin,
};

export const OilCanDripIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = OilCanDripVariants[variant as keyof typeof OilCanDripVariants]
      ?? OilCanDripVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use OilCanDripIcon instead. */
export { OilCanDripIcon as OilCanDrip };

const OilTempVariants = {
  "default": OilTempIconDefault,
  "light": OilTempIconLight,
  "regular": OilTempIconRegular,
  "thin": OilTempIconThin,
};

export const OilTempIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = OilTempVariants[variant as keyof typeof OilTempVariants]
      ?? OilTempVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use OilTempIcon instead. */
export { OilTempIcon as OilTemp };

const OilWellVariants = {
  "default": OilWellIconDefault,
  "light": OilWellIconLight,
  "regular": OilWellIconRegular,
  "thin": OilWellIconThin,
};

export const OilWellIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = OilWellVariants[variant as keyof typeof OilWellVariants]
      ?? OilWellVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use OilWellIcon instead. */
export { OilWellIcon as OilWell };

const OliveVariants = {
  "default": OliveIconDefault,
  "light": OliveIconLight,
  "regular": OliveIconRegular,
  "thin": OliveIconThin,
};

export const OliveIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = OliveVariants[variant as keyof typeof OliveVariants]
      ?? OliveVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use OliveIcon instead. */
export { OliveIcon as Olive };

const OliveBranchVariants = {
  "default": OliveBranchIconDefault,
  "light": OliveBranchIconLight,
  "regular": OliveBranchIconRegular,
  "thin": OliveBranchIconThin,
};

export const OliveBranchIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = OliveBranchVariants[variant as keyof typeof OliveBranchVariants]
      ?? OliveBranchVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use OliveBranchIcon instead. */
export { OliveBranchIcon as OliveBranch };

const OmVariants = {
  "default": OmIconDefault,
  "light": OmIconLight,
  "regular": OmIconRegular,
  "thin": OmIconThin,
};

export const OmIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = OmVariants[variant as keyof typeof OmVariants]
      ?? OmVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use OmIcon instead. */
export { OmIcon as Om };

const OmegaVariants = {
  "light": OmegaIconLight,
  "regular": OmegaIconRegular,
  "thin": OmegaIconThin,
};

export const OmegaIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = OmegaVariants[variant as keyof typeof OmegaVariants]
      ?? OmegaVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use OmegaIcon instead. */
export { OmegaIcon as Omega };

const OnionVariants = {
  "default": OnionIconDefault,
  "light": OnionIconLight,
  "regular": OnionIconRegular,
  "thin": OnionIconThin,
};

export const OnionIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = OnionVariants[variant as keyof typeof OnionVariants]
      ?? OnionVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use OnionIcon instead. */
export { OnionIcon as Onion };

const OpenCaptioningVariants = {
  "default": OpenCaptioningIconDefault,
  "light": OpenCaptioningIconLight,
  "regular": OpenCaptioningIconRegular,
  "thin": OpenCaptioningIconThin,
};

export const OpenCaptioningIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = OpenCaptioningVariants[variant as keyof typeof OpenCaptioningVariants]
      ?? OpenCaptioningVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use OpenCaptioningIcon instead. */
export { OpenCaptioningIcon as OpenCaptioning };

const OpossumVariants = {
  "default": OpossumIconDefault,
  "light": OpossumIconLight,
  "regular": OpossumIconRegular,
  "thin": OpossumIconThin,
};

export const OpossumIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = OpossumVariants[variant as keyof typeof OpossumVariants]
      ?? OpossumVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use OpossumIcon instead. */
export { OpossumIcon as Opossum };

const OptionVariants = {
  "default": OptionIconDefault,
  "light": OptionIconLight,
  "regular": OptionIconRegular,
  "thin": OptionIconThin,
};

export const OptionIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = OptionVariants[variant as keyof typeof OptionVariants]
      ?? OptionVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use OptionIcon instead. */
export { OptionIcon as Option };

const OrnamentVariants = {
  "default": OrnamentIconDefault,
  "light": OrnamentIconLight,
  "regular": OrnamentIconRegular,
  "thin": OrnamentIconThin,
};

export const OrnamentIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = OrnamentVariants[variant as keyof typeof OrnamentVariants]
      ?? OrnamentVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use OrnamentIcon instead. */
export { OrnamentIcon as Ornament };

const OtterVariants = {
  "default": OtterIconDefault,
  "light": OtterIconLight,
  "regular": OtterIconRegular,
  "thin": OtterIconThin,
};

export const OtterIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = OtterVariants[variant as keyof typeof OtterVariants]
      ?? OtterVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use OtterIcon instead. */
export { OtterIcon as Otter };

const OutletVariants = {
  "default": OutletIconDefault,
  "light": OutletIconLight,
  "regular": OutletIconRegular,
  "thin": OutletIconThin,
};

export const OutletIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = OutletVariants[variant as keyof typeof OutletVariants]
      ?? OutletVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use OutletIcon instead. */
export { OutletIcon as Outlet };

const OvenVariants = {
  "default": OvenIconDefault,
  "light": OvenIconLight,
  "regular": OvenIconRegular,
  "thin": OvenIconThin,
};

export const OvenIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = OvenVariants[variant as keyof typeof OvenVariants]
      ?? OvenVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use OvenIcon instead. */
export { OvenIcon as Oven };

const OverlineVariants = {
  "default": OverlineIconDefault,
  "light": OverlineIconLight,
  "regular": OverlineIconRegular,
  "thin": OverlineIconThin,
};

export const OverlineIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = OverlineVariants[variant as keyof typeof OverlineVariants]
      ?? OverlineVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use OverlineIcon instead. */
export { OverlineIcon as Overline };

const OwlVariants = {
  "default": OwlIconDefault,
  "light": OwlIconLight,
  "regular": OwlIconRegular,
  "thin": OwlIconThin,
};

export const OwlIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = OwlVariants[variant as keyof typeof OwlVariants]
      ?? OwlVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use OwlIcon instead. */
export { OwlIcon as Owl };
