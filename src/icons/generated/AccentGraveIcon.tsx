import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { AccentGraveIconLight as AccentGraveIconLightClassic, AccentGraveIconRegular as AccentGraveIconRegularClassic, AccentGraveIconSolid as AccentGraveIconSolidClassic, AccentGraveIconThin as AccentGraveIconThinClassic } from "../static/classic/a.js";
import { AccentGraveIconLight as AccentGraveIconLightDuotone, AccentGraveIconRegular as AccentGraveIconRegularDuotone, AccentGraveIconThin as AccentGraveIconThinDuotone } from "../static/duotone/a.js";
import { AccentGraveIconLight as AccentGraveIconLightSharp, AccentGraveIconRegular as AccentGraveIconRegularSharp, AccentGraveIconSolid as AccentGraveIconSolidSharp, AccentGraveIconThin as AccentGraveIconThinSharp } from "../static/sharp/a.js";
import { AccentGraveIconLight as AccentGraveIconLightSharpDuotone, AccentGraveIconRegular as AccentGraveIconRegularSharpDuotone, AccentGraveIconThin as AccentGraveIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": AccentGraveIconLightClassic,
    "regular": AccentGraveIconRegularClassic,
    "solid": AccentGraveIconSolidClassic,
    "thin": AccentGraveIconThinClassic,
  },
  "duotone": {
    "light": AccentGraveIconLightDuotone,
    "regular": AccentGraveIconRegularDuotone,
    "thin": AccentGraveIconThinDuotone,
  },
  "sharp": {
    "light": AccentGraveIconLightSharp,
    "regular": AccentGraveIconRegularSharp,
    "solid": AccentGraveIconSolidSharp,
    "thin": AccentGraveIconThinSharp,
  },
  "sharp-duotone": {
    "light": AccentGraveIconLightSharpDuotone,
    "regular": AccentGraveIconRegularSharpDuotone,
    "thin": AccentGraveIconThinSharpDuotone,
  },
};

export const AccentGraveIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
