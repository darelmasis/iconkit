import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ToggleLargeOnIconLight as ToggleLargeOnIconLightClassic, ToggleLargeOnIconRegular as ToggleLargeOnIconRegularClassic, ToggleLargeOnIconSolid as ToggleLargeOnIconSolidClassic, ToggleLargeOnIconThin as ToggleLargeOnIconThinClassic } from "../static/classic/t.js";
import { ToggleLargeOnIconDefault as ToggleLargeOnIconDefaultDuotone, ToggleLargeOnIconLight as ToggleLargeOnIconLightDuotone, ToggleLargeOnIconRegular as ToggleLargeOnIconRegularDuotone, ToggleLargeOnIconThin as ToggleLargeOnIconThinDuotone } from "../static/duotone/t.js";
import { ToggleLargeOnIconLight as ToggleLargeOnIconLightSharp, ToggleLargeOnIconRegular as ToggleLargeOnIconRegularSharp, ToggleLargeOnIconSolid as ToggleLargeOnIconSolidSharp, ToggleLargeOnIconThin as ToggleLargeOnIconThinSharp } from "../static/sharp/t.js";
import { ToggleLargeOnIconLight as ToggleLargeOnIconLightSharpDuotone, ToggleLargeOnIconRegular as ToggleLargeOnIconRegularSharpDuotone, ToggleLargeOnIconSolid as ToggleLargeOnIconSolidSharpDuotone, ToggleLargeOnIconThin as ToggleLargeOnIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ToggleLargeOnIconLightClassic,
    "regular": ToggleLargeOnIconRegularClassic,
    "solid": ToggleLargeOnIconSolidClassic,
    "thin": ToggleLargeOnIconThinClassic,
  },
  "duotone": {
    "default": ToggleLargeOnIconDefaultDuotone,
    "light": ToggleLargeOnIconLightDuotone,
    "regular": ToggleLargeOnIconRegularDuotone,
    "thin": ToggleLargeOnIconThinDuotone,
  },
  "sharp": {
    "light": ToggleLargeOnIconLightSharp,
    "regular": ToggleLargeOnIconRegularSharp,
    "solid": ToggleLargeOnIconSolidSharp,
    "thin": ToggleLargeOnIconThinSharp,
  },
  "sharp-duotone": {
    "light": ToggleLargeOnIconLightSharpDuotone,
    "regular": ToggleLargeOnIconRegularSharpDuotone,
    "solid": ToggleLargeOnIconSolidSharpDuotone,
    "thin": ToggleLargeOnIconThinSharpDuotone,
  },
};

export const ToggleLargeOnIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
