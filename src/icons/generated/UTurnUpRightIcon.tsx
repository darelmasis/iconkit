import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { UTurnUpRightIconLight as UTurnUpRightIconLightClassic, UTurnUpRightIconRegular as UTurnUpRightIconRegularClassic, UTurnUpRightIconSolid as UTurnUpRightIconSolidClassic, UTurnUpRightIconThin as UTurnUpRightIconThinClassic } from "../static/classic/u.js";
import { UTurnUpRightIconDefault as UTurnUpRightIconDefaultDuotone, UTurnUpRightIconLight as UTurnUpRightIconLightDuotone, UTurnUpRightIconRegular as UTurnUpRightIconRegularDuotone, UTurnUpRightIconThin as UTurnUpRightIconThinDuotone } from "../static/duotone/u.js";
import { UTurnUpRightIconThin as UTurnUpRightIconThinGraphite } from "../static/graphite/u.js";
import { UTurnUpRightIconLight as UTurnUpRightIconLightSharp, UTurnUpRightIconRegular as UTurnUpRightIconRegularSharp, UTurnUpRightIconSolid as UTurnUpRightIconSolidSharp, UTurnUpRightIconThin as UTurnUpRightIconThinSharp } from "../static/sharp/u.js";
import { UTurnUpRightIconLight as UTurnUpRightIconLightSharpDuotone, UTurnUpRightIconRegular as UTurnUpRightIconRegularSharpDuotone, UTurnUpRightIconSolid as UTurnUpRightIconSolidSharpDuotone, UTurnUpRightIconThin as UTurnUpRightIconThinSharpDuotone } from "../static/sharp-duotone/u.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": UTurnUpRightIconLightClassic,
    "regular": UTurnUpRightIconRegularClassic,
    "solid": UTurnUpRightIconSolidClassic,
    "thin": UTurnUpRightIconThinClassic,
  },
  "duotone": {
    "default": UTurnUpRightIconDefaultDuotone,
    "light": UTurnUpRightIconLightDuotone,
    "regular": UTurnUpRightIconRegularDuotone,
    "thin": UTurnUpRightIconThinDuotone,
  },
  "graphite": {
    "thin": UTurnUpRightIconThinGraphite,
  },
  "sharp": {
    "light": UTurnUpRightIconLightSharp,
    "regular": UTurnUpRightIconRegularSharp,
    "solid": UTurnUpRightIconSolidSharp,
    "thin": UTurnUpRightIconThinSharp,
  },
  "sharp-duotone": {
    "light": UTurnUpRightIconLightSharpDuotone,
    "regular": UTurnUpRightIconRegularSharpDuotone,
    "solid": UTurnUpRightIconSolidSharpDuotone,
    "thin": UTurnUpRightIconThinSharpDuotone,
  },
};

export const UTurnUpRightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
  ({ iconStyle = "classic", variant, ...props }, ref) => {
    const requestedStyle = Object.prototype.hasOwnProperty.call(sources, iconStyle)
      ? sources[iconStyle]
      : undefined;
    const selectedStyle = requestedStyle ?? sources["classic"];
    if (!selectedStyle) return null;
    const Icon = variant && Object.prototype.hasOwnProperty.call(selectedStyle, variant)
      ? selectedStyle[variant]
      : selectedStyle.regular
        ?? selectedStyle.default
        ?? Object.values(selectedStyle)[0];
    return Icon ? <Icon {...props} ref={ref} /> : null;
  },
);
