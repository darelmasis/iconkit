import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ToggleOnIconLight as ToggleOnIconLightClassic, ToggleOnIconRegular as ToggleOnIconRegularClassic, ToggleOnIconSolid as ToggleOnIconSolidClassic, ToggleOnIconThin as ToggleOnIconThinClassic } from "../static/classic/t.js";
import { ToggleOnIconDefault as ToggleOnIconDefaultDuotone, ToggleOnIconLight as ToggleOnIconLightDuotone, ToggleOnIconRegular as ToggleOnIconRegularDuotone, ToggleOnIconThin as ToggleOnIconThinDuotone } from "../static/duotone/t.js";
import { ToggleOnIconLight as ToggleOnIconLightSharp, ToggleOnIconRegular as ToggleOnIconRegularSharp, ToggleOnIconSolid as ToggleOnIconSolidSharp, ToggleOnIconThin as ToggleOnIconThinSharp } from "../static/sharp/t.js";
import { ToggleOnIconLight as ToggleOnIconLightSharpDuotone, ToggleOnIconRegular as ToggleOnIconRegularSharpDuotone, ToggleOnIconSolid as ToggleOnIconSolidSharpDuotone, ToggleOnIconThin as ToggleOnIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ToggleOnIconLightClassic,
    "regular": ToggleOnIconRegularClassic,
    "solid": ToggleOnIconSolidClassic,
    "thin": ToggleOnIconThinClassic,
  },
  "duotone": {
    "default": ToggleOnIconDefaultDuotone,
    "light": ToggleOnIconLightDuotone,
    "regular": ToggleOnIconRegularDuotone,
    "thin": ToggleOnIconThinDuotone,
  },
  "sharp": {
    "light": ToggleOnIconLightSharp,
    "regular": ToggleOnIconRegularSharp,
    "solid": ToggleOnIconSolidSharp,
    "thin": ToggleOnIconThinSharp,
  },
  "sharp-duotone": {
    "light": ToggleOnIconLightSharpDuotone,
    "regular": ToggleOnIconRegularSharpDuotone,
    "solid": ToggleOnIconSolidSharpDuotone,
    "thin": ToggleOnIconThinSharpDuotone,
  },
};

export const ToggleOnIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
