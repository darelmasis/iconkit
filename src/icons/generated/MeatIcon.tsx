import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { MeatIconLight as MeatIconLightClassic, MeatIconRegular as MeatIconRegularClassic, MeatIconSolid as MeatIconSolidClassic, MeatIconThin as MeatIconThinClassic } from "../static/classic/m.js";
import { MeatIconDefault as MeatIconDefaultDuotone, MeatIconLight as MeatIconLightDuotone, MeatIconRegular as MeatIconRegularDuotone, MeatIconThin as MeatIconThinDuotone } from "../static/duotone/m.js";
import { MeatIconLight as MeatIconLightSharp, MeatIconRegular as MeatIconRegularSharp, MeatIconSolid as MeatIconSolidSharp, MeatIconThin as MeatIconThinSharp } from "../static/sharp/m.js";
import { MeatIconLight as MeatIconLightSharpDuotone, MeatIconRegular as MeatIconRegularSharpDuotone, MeatIconSolid as MeatIconSolidSharpDuotone, MeatIconThin as MeatIconThinSharpDuotone } from "../static/sharp-duotone/m.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": MeatIconLightClassic,
    "regular": MeatIconRegularClassic,
    "solid": MeatIconSolidClassic,
    "thin": MeatIconThinClassic,
  },
  "duotone": {
    "default": MeatIconDefaultDuotone,
    "light": MeatIconLightDuotone,
    "regular": MeatIconRegularDuotone,
    "thin": MeatIconThinDuotone,
  },
  "sharp": {
    "light": MeatIconLightSharp,
    "regular": MeatIconRegularSharp,
    "solid": MeatIconSolidSharp,
    "thin": MeatIconThinSharp,
  },
  "sharp-duotone": {
    "light": MeatIconLightSharpDuotone,
    "regular": MeatIconRegularSharpDuotone,
    "solid": MeatIconSolidSharpDuotone,
    "thin": MeatIconThinSharpDuotone,
  },
};

export const MeatIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
