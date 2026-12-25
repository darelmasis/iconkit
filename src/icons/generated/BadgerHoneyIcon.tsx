import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BadgerHoneyIconLight as BadgerHoneyIconLightClassic, BadgerHoneyIconRegular as BadgerHoneyIconRegularClassic, BadgerHoneyIconSolid as BadgerHoneyIconSolidClassic, BadgerHoneyIconThin as BadgerHoneyIconThinClassic } from "../static/classic/b.js";
import { BadgerHoneyIconDefault as BadgerHoneyIconDefaultDuotone, BadgerHoneyIconLight as BadgerHoneyIconLightDuotone, BadgerHoneyIconRegular as BadgerHoneyIconRegularDuotone, BadgerHoneyIconThin as BadgerHoneyIconThinDuotone } from "../static/duotone/b.js";
import { BadgerHoneyIconLight as BadgerHoneyIconLightSharp, BadgerHoneyIconRegular as BadgerHoneyIconRegularSharp, BadgerHoneyIconSolid as BadgerHoneyIconSolidSharp, BadgerHoneyIconThin as BadgerHoneyIconThinSharp } from "../static/sharp/b.js";
import { BadgerHoneyIconLight as BadgerHoneyIconLightSharpDuotone, BadgerHoneyIconRegular as BadgerHoneyIconRegularSharpDuotone, BadgerHoneyIconSolid as BadgerHoneyIconSolidSharpDuotone, BadgerHoneyIconThin as BadgerHoneyIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BadgerHoneyIconLightClassic,
    "regular": BadgerHoneyIconRegularClassic,
    "solid": BadgerHoneyIconSolidClassic,
    "thin": BadgerHoneyIconThinClassic,
  },
  "duotone": {
    "default": BadgerHoneyIconDefaultDuotone,
    "light": BadgerHoneyIconLightDuotone,
    "regular": BadgerHoneyIconRegularDuotone,
    "thin": BadgerHoneyIconThinDuotone,
  },
  "sharp": {
    "light": BadgerHoneyIconLightSharp,
    "regular": BadgerHoneyIconRegularSharp,
    "solid": BadgerHoneyIconSolidSharp,
    "thin": BadgerHoneyIconThinSharp,
  },
  "sharp-duotone": {
    "light": BadgerHoneyIconLightSharpDuotone,
    "regular": BadgerHoneyIconRegularSharpDuotone,
    "solid": BadgerHoneyIconSolidSharpDuotone,
    "thin": BadgerHoneyIconThinSharpDuotone,
  },
};

export const BadgerHoneyIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
