import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SyringeIconLight as SyringeIconLightClassic, SyringeIconRegular as SyringeIconRegularClassic, SyringeIconSolid as SyringeIconSolidClassic, SyringeIconThin as SyringeIconThinClassic } from "../static/classic/s.js";
import { SyringeIconDefault as SyringeIconDefaultDuotone, SyringeIconLight as SyringeIconLightDuotone, SyringeIconRegular as SyringeIconRegularDuotone, SyringeIconThin as SyringeIconThinDuotone } from "../static/duotone/s.js";
import { SyringeIconLight as SyringeIconLightSharp, SyringeIconRegular as SyringeIconRegularSharp, SyringeIconSolid as SyringeIconSolidSharp, SyringeIconThin as SyringeIconThinSharp } from "../static/sharp/s.js";
import { SyringeIconLight as SyringeIconLightSharpDuotone, SyringeIconRegular as SyringeIconRegularSharpDuotone, SyringeIconSolid as SyringeIconSolidSharpDuotone, SyringeIconThin as SyringeIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SyringeIconLightClassic,
    "regular": SyringeIconRegularClassic,
    "solid": SyringeIconSolidClassic,
    "thin": SyringeIconThinClassic,
  },
  "duotone": {
    "default": SyringeIconDefaultDuotone,
    "light": SyringeIconLightDuotone,
    "regular": SyringeIconRegularDuotone,
    "thin": SyringeIconThinDuotone,
  },
  "sharp": {
    "light": SyringeIconLightSharp,
    "regular": SyringeIconRegularSharp,
    "solid": SyringeIconSolidSharp,
    "thin": SyringeIconThinSharp,
  },
  "sharp-duotone": {
    "light": SyringeIconLightSharpDuotone,
    "regular": SyringeIconRegularSharpDuotone,
    "solid": SyringeIconSolidSharpDuotone,
    "thin": SyringeIconThinSharpDuotone,
  },
};

export const SyringeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
