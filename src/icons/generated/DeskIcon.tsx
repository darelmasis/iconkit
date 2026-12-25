import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { DeskIconLight as DeskIconLightClassic, DeskIconRegular as DeskIconRegularClassic, DeskIconSolid as DeskIconSolidClassic, DeskIconThin as DeskIconThinClassic } from "../static/classic/d.js";
import { DeskIconDefault as DeskIconDefaultDuotone, DeskIconLight as DeskIconLightDuotone, DeskIconRegular as DeskIconRegularDuotone, DeskIconThin as DeskIconThinDuotone } from "../static/duotone/d.js";
import { DeskIconLight as DeskIconLightSharp, DeskIconRegular as DeskIconRegularSharp, DeskIconSolid as DeskIconSolidSharp, DeskIconThin as DeskIconThinSharp } from "../static/sharp/d.js";
import { DeskIconLight as DeskIconLightSharpDuotone, DeskIconRegular as DeskIconRegularSharpDuotone, DeskIconSolid as DeskIconSolidSharpDuotone, DeskIconThin as DeskIconThinSharpDuotone } from "../static/sharp-duotone/d.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": DeskIconLightClassic,
    "regular": DeskIconRegularClassic,
    "solid": DeskIconSolidClassic,
    "thin": DeskIconThinClassic,
  },
  "duotone": {
    "default": DeskIconDefaultDuotone,
    "light": DeskIconLightDuotone,
    "regular": DeskIconRegularDuotone,
    "thin": DeskIconThinDuotone,
  },
  "sharp": {
    "light": DeskIconLightSharp,
    "regular": DeskIconRegularSharp,
    "solid": DeskIconSolidSharp,
    "thin": DeskIconThinSharp,
  },
  "sharp-duotone": {
    "light": DeskIconLightSharpDuotone,
    "regular": DeskIconRegularSharpDuotone,
    "solid": DeskIconSolidSharpDuotone,
    "thin": DeskIconThinSharpDuotone,
  },
};

export const DeskIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
