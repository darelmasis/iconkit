import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HammerWarIconLight as HammerWarIconLightClassic, HammerWarIconRegular as HammerWarIconRegularClassic, HammerWarIconSolid as HammerWarIconSolidClassic, HammerWarIconThin as HammerWarIconThinClassic } from "../static/classic/h.js";
import { HammerWarIconDefault as HammerWarIconDefaultDuotone, HammerWarIconLight as HammerWarIconLightDuotone, HammerWarIconRegular as HammerWarIconRegularDuotone, HammerWarIconThin as HammerWarIconThinDuotone } from "../static/duotone/h.js";
import { HammerWarIconLight as HammerWarIconLightSharp, HammerWarIconRegular as HammerWarIconRegularSharp, HammerWarIconSolid as HammerWarIconSolidSharp, HammerWarIconThin as HammerWarIconThinSharp } from "../static/sharp/h.js";
import { HammerWarIconLight as HammerWarIconLightSharpDuotone, HammerWarIconRegular as HammerWarIconRegularSharpDuotone, HammerWarIconSolid as HammerWarIconSolidSharpDuotone, HammerWarIconThin as HammerWarIconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": HammerWarIconLightClassic,
    "regular": HammerWarIconRegularClassic,
    "solid": HammerWarIconSolidClassic,
    "thin": HammerWarIconThinClassic,
  },
  "duotone": {
    "default": HammerWarIconDefaultDuotone,
    "light": HammerWarIconLightDuotone,
    "regular": HammerWarIconRegularDuotone,
    "thin": HammerWarIconThinDuotone,
  },
  "sharp": {
    "light": HammerWarIconLightSharp,
    "regular": HammerWarIconRegularSharp,
    "solid": HammerWarIconSolidSharp,
    "thin": HammerWarIconThinSharp,
  },
  "sharp-duotone": {
    "light": HammerWarIconLightSharpDuotone,
    "regular": HammerWarIconRegularSharpDuotone,
    "solid": HammerWarIconSolidSharpDuotone,
    "thin": HammerWarIconThinSharpDuotone,
  },
};

export const HammerWarIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
