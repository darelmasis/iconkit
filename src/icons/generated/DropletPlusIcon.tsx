import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { DropletPlusIconLight as DropletPlusIconLightClassic, DropletPlusIconRegular as DropletPlusIconRegularClassic, DropletPlusIconSolid as DropletPlusIconSolidClassic, DropletPlusIconThin as DropletPlusIconThinClassic } from "../static/classic/d.js";
import { DropletPlusIconDefault as DropletPlusIconDefaultDuotone, DropletPlusIconLight as DropletPlusIconLightDuotone, DropletPlusIconRegular as DropletPlusIconRegularDuotone, DropletPlusIconThin as DropletPlusIconThinDuotone } from "../static/duotone/d.js";
import { DropletPlusIconLight as DropletPlusIconLightSharp, DropletPlusIconRegular as DropletPlusIconRegularSharp, DropletPlusIconSolid as DropletPlusIconSolidSharp, DropletPlusIconThin as DropletPlusIconThinSharp } from "../static/sharp/d.js";
import { DropletPlusIconLight as DropletPlusIconLightSharpDuotone, DropletPlusIconRegular as DropletPlusIconRegularSharpDuotone, DropletPlusIconSolid as DropletPlusIconSolidSharpDuotone, DropletPlusIconThin as DropletPlusIconThinSharpDuotone } from "../static/sharp-duotone/d.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": DropletPlusIconLightClassic,
    "regular": DropletPlusIconRegularClassic,
    "solid": DropletPlusIconSolidClassic,
    "thin": DropletPlusIconThinClassic,
  },
  "duotone": {
    "default": DropletPlusIconDefaultDuotone,
    "light": DropletPlusIconLightDuotone,
    "regular": DropletPlusIconRegularDuotone,
    "thin": DropletPlusIconThinDuotone,
  },
  "sharp": {
    "light": DropletPlusIconLightSharp,
    "regular": DropletPlusIconRegularSharp,
    "solid": DropletPlusIconSolidSharp,
    "thin": DropletPlusIconThinSharp,
  },
  "sharp-duotone": {
    "light": DropletPlusIconLightSharpDuotone,
    "regular": DropletPlusIconRegularSharpDuotone,
    "solid": DropletPlusIconSolidSharpDuotone,
    "thin": DropletPlusIconThinSharpDuotone,
  },
};

export const DropletPlusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
