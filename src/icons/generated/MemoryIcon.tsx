import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { MemoryIconLight as MemoryIconLightClassic, MemoryIconRegular as MemoryIconRegularClassic, MemoryIconSolid as MemoryIconSolidClassic, MemoryIconThin as MemoryIconThinClassic } from "../static/classic/m.js";
import { MemoryIconDefault as MemoryIconDefaultDuotone, MemoryIconLight as MemoryIconLightDuotone, MemoryIconRegular as MemoryIconRegularDuotone, MemoryIconThin as MemoryIconThinDuotone } from "../static/duotone/m.js";
import { MemoryIconLight as MemoryIconLightSharp, MemoryIconRegular as MemoryIconRegularSharp, MemoryIconSolid as MemoryIconSolidSharp, MemoryIconThin as MemoryIconThinSharp } from "../static/sharp/m.js";
import { MemoryIconLight as MemoryIconLightSharpDuotone, MemoryIconRegular as MemoryIconRegularSharpDuotone, MemoryIconSolid as MemoryIconSolidSharpDuotone, MemoryIconThin as MemoryIconThinSharpDuotone } from "../static/sharp-duotone/m.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": MemoryIconLightClassic,
    "regular": MemoryIconRegularClassic,
    "solid": MemoryIconSolidClassic,
    "thin": MemoryIconThinClassic,
  },
  "duotone": {
    "default": MemoryIconDefaultDuotone,
    "light": MemoryIconLightDuotone,
    "regular": MemoryIconRegularDuotone,
    "thin": MemoryIconThinDuotone,
  },
  "sharp": {
    "light": MemoryIconLightSharp,
    "regular": MemoryIconRegularSharp,
    "solid": MemoryIconSolidSharp,
    "thin": MemoryIconThinSharp,
  },
  "sharp-duotone": {
    "light": MemoryIconLightSharpDuotone,
    "regular": MemoryIconRegularSharpDuotone,
    "solid": MemoryIconSolidSharpDuotone,
    "thin": MemoryIconThinSharpDuotone,
  },
};

export const MemoryIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
