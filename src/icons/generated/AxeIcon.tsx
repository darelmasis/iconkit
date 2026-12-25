import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { AxeIconLight as AxeIconLightClassic, AxeIconRegular as AxeIconRegularClassic, AxeIconSolid as AxeIconSolidClassic, AxeIconThin as AxeIconThinClassic } from "../static/classic/a.js";
import { AxeIconDefault as AxeIconDefaultDuotone, AxeIconLight as AxeIconLightDuotone, AxeIconRegular as AxeIconRegularDuotone, AxeIconThin as AxeIconThinDuotone } from "../static/duotone/a.js";
import { AxeIconLight as AxeIconLightSharp, AxeIconRegular as AxeIconRegularSharp, AxeIconSolid as AxeIconSolidSharp, AxeIconThin as AxeIconThinSharp } from "../static/sharp/a.js";
import { AxeIconLight as AxeIconLightSharpDuotone, AxeIconRegular as AxeIconRegularSharpDuotone, AxeIconSolid as AxeIconSolidSharpDuotone, AxeIconThin as AxeIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": AxeIconLightClassic,
    "regular": AxeIconRegularClassic,
    "solid": AxeIconSolidClassic,
    "thin": AxeIconThinClassic,
  },
  "duotone": {
    "default": AxeIconDefaultDuotone,
    "light": AxeIconLightDuotone,
    "regular": AxeIconRegularDuotone,
    "thin": AxeIconThinDuotone,
  },
  "sharp": {
    "light": AxeIconLightSharp,
    "regular": AxeIconRegularSharp,
    "solid": AxeIconSolidSharp,
    "thin": AxeIconThinSharp,
  },
  "sharp-duotone": {
    "light": AxeIconLightSharpDuotone,
    "regular": AxeIconRegularSharpDuotone,
    "solid": AxeIconSolidSharpDuotone,
    "thin": AxeIconThinSharpDuotone,
  },
};

export const AxeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
