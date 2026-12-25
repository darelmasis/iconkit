import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { MemoPadIconLight as MemoPadIconLightClassic, MemoPadIconRegular as MemoPadIconRegularClassic, MemoPadIconSolid as MemoPadIconSolidClassic, MemoPadIconThin as MemoPadIconThinClassic } from "../static/classic/m.js";
import { MemoPadIconDefault as MemoPadIconDefaultDuotone, MemoPadIconLight as MemoPadIconLightDuotone, MemoPadIconRegular as MemoPadIconRegularDuotone, MemoPadIconThin as MemoPadIconThinDuotone } from "../static/duotone/m.js";
import { MemoPadIconLight as MemoPadIconLightSharp, MemoPadIconRegular as MemoPadIconRegularSharp, MemoPadIconSolid as MemoPadIconSolidSharp, MemoPadIconThin as MemoPadIconThinSharp } from "../static/sharp/m.js";
import { MemoPadIconLight as MemoPadIconLightSharpDuotone, MemoPadIconRegular as MemoPadIconRegularSharpDuotone, MemoPadIconSolid as MemoPadIconSolidSharpDuotone, MemoPadIconThin as MemoPadIconThinSharpDuotone } from "../static/sharp-duotone/m.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": MemoPadIconLightClassic,
    "regular": MemoPadIconRegularClassic,
    "solid": MemoPadIconSolidClassic,
    "thin": MemoPadIconThinClassic,
  },
  "duotone": {
    "default": MemoPadIconDefaultDuotone,
    "light": MemoPadIconLightDuotone,
    "regular": MemoPadIconRegularDuotone,
    "thin": MemoPadIconThinDuotone,
  },
  "sharp": {
    "light": MemoPadIconLightSharp,
    "regular": MemoPadIconRegularSharp,
    "solid": MemoPadIconSolidSharp,
    "thin": MemoPadIconThinSharp,
  },
  "sharp-duotone": {
    "light": MemoPadIconLightSharpDuotone,
    "regular": MemoPadIconRegularSharpDuotone,
    "solid": MemoPadIconSolidSharpDuotone,
    "thin": MemoPadIconThinSharpDuotone,
  },
};

export const MemoPadIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
