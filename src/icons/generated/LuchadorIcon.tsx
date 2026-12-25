import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { LuchadorIconLight as LuchadorIconLightClassic, LuchadorIconRegular as LuchadorIconRegularClassic, LuchadorIconSolid as LuchadorIconSolidClassic, LuchadorIconThin as LuchadorIconThinClassic } from "../static/classic/l.js";
import { LuchadorIconDefault as LuchadorIconDefaultDuotone, LuchadorIconLight as LuchadorIconLightDuotone, LuchadorIconRegular as LuchadorIconRegularDuotone, LuchadorIconThin as LuchadorIconThinDuotone } from "../static/duotone/l.js";
import { LuchadorIconLight as LuchadorIconLightSharp, LuchadorIconRegular as LuchadorIconRegularSharp, LuchadorIconSolid as LuchadorIconSolidSharp, LuchadorIconThin as LuchadorIconThinSharp } from "../static/sharp/l.js";
import { LuchadorIconLight as LuchadorIconLightSharpDuotone, LuchadorIconRegular as LuchadorIconRegularSharpDuotone, LuchadorIconSolid as LuchadorIconSolidSharpDuotone, LuchadorIconThin as LuchadorIconThinSharpDuotone } from "../static/sharp-duotone/l.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": LuchadorIconLightClassic,
    "regular": LuchadorIconRegularClassic,
    "solid": LuchadorIconSolidClassic,
    "thin": LuchadorIconThinClassic,
  },
  "duotone": {
    "default": LuchadorIconDefaultDuotone,
    "light": LuchadorIconLightDuotone,
    "regular": LuchadorIconRegularDuotone,
    "thin": LuchadorIconThinDuotone,
  },
  "sharp": {
    "light": LuchadorIconLightSharp,
    "regular": LuchadorIconRegularSharp,
    "solid": LuchadorIconSolidSharp,
    "thin": LuchadorIconThinSharp,
  },
  "sharp-duotone": {
    "light": LuchadorIconLightSharpDuotone,
    "regular": LuchadorIconRegularSharpDuotone,
    "solid": LuchadorIconSolidSharpDuotone,
    "thin": LuchadorIconThinSharpDuotone,
  },
};

export const LuchadorIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
