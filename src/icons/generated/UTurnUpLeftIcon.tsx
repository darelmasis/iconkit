import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { UTurnUpLeftIconLight as UTurnUpLeftIconLightClassic, UTurnUpLeftIconRegular as UTurnUpLeftIconRegularClassic, UTurnUpLeftIconSolid as UTurnUpLeftIconSolidClassic, UTurnUpLeftIconThin as UTurnUpLeftIconThinClassic } from "../static/classic/u.js";
import { UTurnUpLeftIconDefault as UTurnUpLeftIconDefaultDuotone, UTurnUpLeftIconLight as UTurnUpLeftIconLightDuotone, UTurnUpLeftIconRegular as UTurnUpLeftIconRegularDuotone, UTurnUpLeftIconThin as UTurnUpLeftIconThinDuotone } from "../static/duotone/u.js";
import { UTurnUpLeftIconThin as UTurnUpLeftIconThinGraphite } from "../static/graphite/u.js";
import { UTurnUpLeftIconLight as UTurnUpLeftIconLightSharp, UTurnUpLeftIconRegular as UTurnUpLeftIconRegularSharp, UTurnUpLeftIconSolid as UTurnUpLeftIconSolidSharp, UTurnUpLeftIconThin as UTurnUpLeftIconThinSharp } from "../static/sharp/u.js";
import { UTurnUpLeftIconLight as UTurnUpLeftIconLightSharpDuotone, UTurnUpLeftIconRegular as UTurnUpLeftIconRegularSharpDuotone, UTurnUpLeftIconSolid as UTurnUpLeftIconSolidSharpDuotone, UTurnUpLeftIconThin as UTurnUpLeftIconThinSharpDuotone } from "../static/sharp-duotone/u.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": UTurnUpLeftIconLightClassic,
    "regular": UTurnUpLeftIconRegularClassic,
    "solid": UTurnUpLeftIconSolidClassic,
    "thin": UTurnUpLeftIconThinClassic,
  },
  "duotone": {
    "default": UTurnUpLeftIconDefaultDuotone,
    "light": UTurnUpLeftIconLightDuotone,
    "regular": UTurnUpLeftIconRegularDuotone,
    "thin": UTurnUpLeftIconThinDuotone,
  },
  "graphite": {
    "thin": UTurnUpLeftIconThinGraphite,
  },
  "sharp": {
    "light": UTurnUpLeftIconLightSharp,
    "regular": UTurnUpLeftIconRegularSharp,
    "solid": UTurnUpLeftIconSolidSharp,
    "thin": UTurnUpLeftIconThinSharp,
  },
  "sharp-duotone": {
    "light": UTurnUpLeftIconLightSharpDuotone,
    "regular": UTurnUpLeftIconRegularSharpDuotone,
    "solid": UTurnUpLeftIconSolidSharpDuotone,
    "thin": UTurnUpLeftIconThinSharpDuotone,
  },
};

export const UTurnUpLeftIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
