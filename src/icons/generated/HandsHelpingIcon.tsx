import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HandsHelpingIconLight as HandsHelpingIconLightClassic, HandsHelpingIconRegular as HandsHelpingIconRegularClassic, HandsHelpingIconSolid as HandsHelpingIconSolidClassic, HandsHelpingIconThin as HandsHelpingIconThinClassic } from "../static/classic/h.js";
import { HandsHelpingIconDefault as HandsHelpingIconDefaultDuotone, HandsHelpingIconLight as HandsHelpingIconLightDuotone, HandsHelpingIconRegular as HandsHelpingIconRegularDuotone, HandsHelpingIconThin as HandsHelpingIconThinDuotone } from "../static/duotone/h.js";
import { HandsHelpingIconLight as HandsHelpingIconLightSharp, HandsHelpingIconRegular as HandsHelpingIconRegularSharp, HandsHelpingIconSolid as HandsHelpingIconSolidSharp, HandsHelpingIconThin as HandsHelpingIconThinSharp } from "../static/sharp/h.js";
import { HandsHelpingIconLight as HandsHelpingIconLightSharpDuotone, HandsHelpingIconRegular as HandsHelpingIconRegularSharpDuotone, HandsHelpingIconSolid as HandsHelpingIconSolidSharpDuotone, HandsHelpingIconThin as HandsHelpingIconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": HandsHelpingIconLightClassic,
    "regular": HandsHelpingIconRegularClassic,
    "solid": HandsHelpingIconSolidClassic,
    "thin": HandsHelpingIconThinClassic,
  },
  "duotone": {
    "default": HandsHelpingIconDefaultDuotone,
    "light": HandsHelpingIconLightDuotone,
    "regular": HandsHelpingIconRegularDuotone,
    "thin": HandsHelpingIconThinDuotone,
  },
  "sharp": {
    "light": HandsHelpingIconLightSharp,
    "regular": HandsHelpingIconRegularSharp,
    "solid": HandsHelpingIconSolidSharp,
    "thin": HandsHelpingIconThinSharp,
  },
  "sharp-duotone": {
    "light": HandsHelpingIconLightSharpDuotone,
    "regular": HandsHelpingIconRegularSharpDuotone,
    "solid": HandsHelpingIconSolidSharpDuotone,
    "thin": HandsHelpingIconThinSharpDuotone,
  },
};

export const HandsHelpingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
