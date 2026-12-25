import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  OIconLight,
  OIconRegular,
  OIconSolid,
  OIconThin,
  OarIconLight,
  OarIconRegular,
  OarIconSolid,
  OarIconThin,
  OarsIconLight,
  OarsIconRegular,
  OarsIconSolid,
  OarsIconThin,
  ObjectExcludeIconLight,
  ObjectExcludeIconRegular,
  ObjectExcludeIconSolid,
  ObjectExcludeIconThin,
  ObjectGroupIconLight,
  ObjectGroupIconRegular,
  ObjectGroupIconSolid,
  ObjectGroupIconThin,
  ObjectIntersectIconLight,
  ObjectIntersectIconRegular,
  ObjectIntersectIconSolid,
  ObjectIntersectIconThin,
  ObjectSubtractIconLight,
  ObjectSubtractIconRegular,
  ObjectSubtractIconSolid,
  ObjectSubtractIconThin,
  ObjectUngroupIconLight,
  ObjectUngroupIconRegular,
  ObjectUngroupIconSolid,
  ObjectUngroupIconThin,
  ObjectUnionIconLight,
  ObjectUnionIconRegular,
  ObjectUnionIconSolid,
  ObjectUnionIconThin,
  ObjectsAlignBottomIconLight,
  ObjectsAlignBottomIconRegular,
  ObjectsAlignBottomIconSolid,
  ObjectsAlignBottomIconThin,
  ObjectsAlignCenterHorizontalIconLight,
  ObjectsAlignCenterHorizontalIconRegular,
  ObjectsAlignCenterHorizontalIconSolid,
  ObjectsAlignCenterHorizontalIconThin,
  ObjectsAlignCenterVerticalIconLight,
  ObjectsAlignCenterVerticalIconRegular,
  ObjectsAlignCenterVerticalIconSolid,
  ObjectsAlignCenterVerticalIconThin,
  ObjectsAlignLeftIconLight,
  ObjectsAlignLeftIconRegular,
  ObjectsAlignLeftIconSolid,
  ObjectsAlignLeftIconThin,
  ObjectsAlignRightIconLight,
  ObjectsAlignRightIconRegular,
  ObjectsAlignRightIconSolid,
  ObjectsAlignRightIconThin,
  ObjectsAlignTopIconLight,
  ObjectsAlignTopIconRegular,
  ObjectsAlignTopIconSolid,
  ObjectsAlignTopIconThin,
  ObjectsColumnIconLight,
  ObjectsColumnIconRegular,
  ObjectsColumnIconSolid,
  ObjectsColumnIconThin,
  OctagonIconLight,
  OctagonIconRegular,
  OctagonIconSolid,
  OctagonIconThin,
  OctagonCheckIconLight,
  OctagonCheckIconRegular,
  OctagonCheckIconSolid,
  OctagonCheckIconThin,
  OctagonDivideIconLight,
  OctagonDivideIconRegular,
  OctagonDivideIconSolid,
  OctagonDivideIconThin,
  OctagonEqualsIconLight,
  OctagonEqualsIconRegular,
  OctagonEqualsIconSolid,
  OctagonEqualsIconThin,
  OctagonExclamationIconLight,
  OctagonExclamationIconRegular,
  OctagonExclamationIconSolid,
  OctagonExclamationIconThin,
  OctagonPlusIconLight,
  OctagonPlusIconRegular,
  OctagonPlusIconSolid,
  OctagonPlusIconThin,
  OctagonXmarkIconLight,
  OctagonXmarkIconRegular,
  OctagonXmarkIconSolid,
  OctagonXmarkIconThin,
  OctopusIconLight,
  OctopusIconRegular,
  OctopusIconSolid,
  OctopusIconThin,
  OilCanIconLight,
  OilCanIconRegular,
  OilCanIconSolid,
  OilCanIconThin,
  OilCanDripIconLight,
  OilCanDripIconRegular,
  OilCanDripIconSolid,
  OilCanDripIconThin,
  OilTempIconLight,
  OilTempIconRegular,
  OilTempIconSolid,
  OilTempIconThin,
  OilWellIconLight,
  OilWellIconRegular,
  OilWellIconSolid,
  OilWellIconThin,
  OliveIconLight,
  OliveIconRegular,
  OliveIconSolid,
  OliveIconThin,
  OliveBranchIconLight,
  OliveBranchIconRegular,
  OliveBranchIconSolid,
  OliveBranchIconThin,
  OmIconLight,
  OmIconRegular,
  OmIconSolid,
  OmIconThin,
  OmegaIconLight,
  OmegaIconRegular,
  OmegaIconSolid,
  OmegaIconThin,
  OnionIconLight,
  OnionIconRegular,
  OnionIconSolid,
  OnionIconThin,
  OpenCaptioningIconLight,
  OpenCaptioningIconRegular,
  OpenCaptioningIconSolid,
  OpenCaptioningIconThin,
  OpossumIconLight,
  OpossumIconRegular,
  OpossumIconSolid,
  OpossumIconThin,
  OptionIconLight,
  OptionIconRegular,
  OptionIconSolid,
  OptionIconThin,
  OrnamentIconLight,
  OrnamentIconRegular,
  OrnamentIconSolid,
  OrnamentIconThin,
  OtterIconLight,
  OtterIconRegular,
  OtterIconSolid,
  OtterIconThin,
  OutletIconLight,
  OutletIconRegular,
  OutletIconSolid,
  OutletIconThin,
  OvenIconLight,
  OvenIconRegular,
  OvenIconSolid,
  OvenIconThin,
  OverlineIconLight,
  OverlineIconRegular,
  OverlineIconSolid,
  OverlineIconThin,
  OwlIconLight,
  OwlIconRegular,
  OwlIconSolid,
  OwlIconThin,
} from "../../../icons/static/classic/o.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const OVariants = {
  "light": OIconLight,
  "regular": OIconRegular,
  "solid": OIconSolid,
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
  "light": OarIconLight,
  "regular": OarIconRegular,
  "solid": OarIconSolid,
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
  "light": OarsIconLight,
  "regular": OarsIconRegular,
  "solid": OarsIconSolid,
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
  "light": ObjectExcludeIconLight,
  "regular": ObjectExcludeIconRegular,
  "solid": ObjectExcludeIconSolid,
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
  "light": ObjectGroupIconLight,
  "regular": ObjectGroupIconRegular,
  "solid": ObjectGroupIconSolid,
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
  "light": ObjectIntersectIconLight,
  "regular": ObjectIntersectIconRegular,
  "solid": ObjectIntersectIconSolid,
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
  "light": ObjectSubtractIconLight,
  "regular": ObjectSubtractIconRegular,
  "solid": ObjectSubtractIconSolid,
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
  "light": ObjectUngroupIconLight,
  "regular": ObjectUngroupIconRegular,
  "solid": ObjectUngroupIconSolid,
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
  "light": ObjectUnionIconLight,
  "regular": ObjectUnionIconRegular,
  "solid": ObjectUnionIconSolid,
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
  "light": ObjectsAlignBottomIconLight,
  "regular": ObjectsAlignBottomIconRegular,
  "solid": ObjectsAlignBottomIconSolid,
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
  "light": ObjectsAlignCenterHorizontalIconLight,
  "regular": ObjectsAlignCenterHorizontalIconRegular,
  "solid": ObjectsAlignCenterHorizontalIconSolid,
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
  "light": ObjectsAlignCenterVerticalIconLight,
  "regular": ObjectsAlignCenterVerticalIconRegular,
  "solid": ObjectsAlignCenterVerticalIconSolid,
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
  "light": ObjectsAlignLeftIconLight,
  "regular": ObjectsAlignLeftIconRegular,
  "solid": ObjectsAlignLeftIconSolid,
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
  "light": ObjectsAlignRightIconLight,
  "regular": ObjectsAlignRightIconRegular,
  "solid": ObjectsAlignRightIconSolid,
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
  "light": ObjectsAlignTopIconLight,
  "regular": ObjectsAlignTopIconRegular,
  "solid": ObjectsAlignTopIconSolid,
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
  "light": ObjectsColumnIconLight,
  "regular": ObjectsColumnIconRegular,
  "solid": ObjectsColumnIconSolid,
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
  "solid": OctagonIconSolid,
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
  "light": OctagonCheckIconLight,
  "regular": OctagonCheckIconRegular,
  "solid": OctagonCheckIconSolid,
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
  "light": OctagonDivideIconLight,
  "regular": OctagonDivideIconRegular,
  "solid": OctagonDivideIconSolid,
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
  "light": OctagonEqualsIconLight,
  "regular": OctagonEqualsIconRegular,
  "solid": OctagonEqualsIconSolid,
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
  "light": OctagonExclamationIconLight,
  "regular": OctagonExclamationIconRegular,
  "solid": OctagonExclamationIconSolid,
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
  "light": OctagonPlusIconLight,
  "regular": OctagonPlusIconRegular,
  "solid": OctagonPlusIconSolid,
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
  "light": OctagonXmarkIconLight,
  "regular": OctagonXmarkIconRegular,
  "solid": OctagonXmarkIconSolid,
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
  "light": OctopusIconLight,
  "regular": OctopusIconRegular,
  "solid": OctopusIconSolid,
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
  "light": OilCanIconLight,
  "regular": OilCanIconRegular,
  "solid": OilCanIconSolid,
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
  "light": OilCanDripIconLight,
  "regular": OilCanDripIconRegular,
  "solid": OilCanDripIconSolid,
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
  "light": OilTempIconLight,
  "regular": OilTempIconRegular,
  "solid": OilTempIconSolid,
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
  "light": OilWellIconLight,
  "regular": OilWellIconRegular,
  "solid": OilWellIconSolid,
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
  "light": OliveIconLight,
  "regular": OliveIconRegular,
  "solid": OliveIconSolid,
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
  "light": OliveBranchIconLight,
  "regular": OliveBranchIconRegular,
  "solid": OliveBranchIconSolid,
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
  "light": OmIconLight,
  "regular": OmIconRegular,
  "solid": OmIconSolid,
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
  "solid": OmegaIconSolid,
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
  "light": OnionIconLight,
  "regular": OnionIconRegular,
  "solid": OnionIconSolid,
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
  "light": OpenCaptioningIconLight,
  "regular": OpenCaptioningIconRegular,
  "solid": OpenCaptioningIconSolid,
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
  "light": OpossumIconLight,
  "regular": OpossumIconRegular,
  "solid": OpossumIconSolid,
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
  "light": OptionIconLight,
  "regular": OptionIconRegular,
  "solid": OptionIconSolid,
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
  "light": OrnamentIconLight,
  "regular": OrnamentIconRegular,
  "solid": OrnamentIconSolid,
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
  "light": OtterIconLight,
  "regular": OtterIconRegular,
  "solid": OtterIconSolid,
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
  "light": OutletIconLight,
  "regular": OutletIconRegular,
  "solid": OutletIconSolid,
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
  "light": OvenIconLight,
  "regular": OvenIconRegular,
  "solid": OvenIconSolid,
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
  "light": OverlineIconLight,
  "regular": OverlineIconRegular,
  "solid": OverlineIconSolid,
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
  "light": OwlIconLight,
  "regular": OwlIconRegular,
  "solid": OwlIconSolid,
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
