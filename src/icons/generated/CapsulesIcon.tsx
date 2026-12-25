import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CapsulesIconLight as CapsulesIconLightClassic, CapsulesIconRegular as CapsulesIconRegularClassic, CapsulesIconSolid as CapsulesIconSolidClassic, CapsulesIconThin as CapsulesIconThinClassic } from "../static/classic/c.js";
import { CapsulesIconDefault as CapsulesIconDefaultDuotone, CapsulesIconLight as CapsulesIconLightDuotone, CapsulesIconRegular as CapsulesIconRegularDuotone, CapsulesIconThin as CapsulesIconThinDuotone } from "../static/duotone/c.js";
import { CapsulesIconLight as CapsulesIconLightSharp, CapsulesIconRegular as CapsulesIconRegularSharp, CapsulesIconSolid as CapsulesIconSolidSharp, CapsulesIconThin as CapsulesIconThinSharp } from "../static/sharp/c.js";
import { CapsulesIconLight as CapsulesIconLightSharpDuotone, CapsulesIconRegular as CapsulesIconRegularSharpDuotone, CapsulesIconSolid as CapsulesIconSolidSharpDuotone, CapsulesIconThin as CapsulesIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CapsulesIconLightClassic,
    "regular": CapsulesIconRegularClassic,
    "solid": CapsulesIconSolidClassic,
    "thin": CapsulesIconThinClassic,
  },
  "duotone": {
    "default": CapsulesIconDefaultDuotone,
    "light": CapsulesIconLightDuotone,
    "regular": CapsulesIconRegularDuotone,
    "thin": CapsulesIconThinDuotone,
  },
  "sharp": {
    "light": CapsulesIconLightSharp,
    "regular": CapsulesIconRegularSharp,
    "solid": CapsulesIconSolidSharp,
    "thin": CapsulesIconThinSharp,
  },
  "sharp-duotone": {
    "light": CapsulesIconLightSharpDuotone,
    "regular": CapsulesIconRegularSharpDuotone,
    "solid": CapsulesIconSolidSharpDuotone,
    "thin": CapsulesIconThinSharpDuotone,
  },
};

export const CapsulesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
