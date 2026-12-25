import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { DownLeftIconLight as DownLeftIconLightClassic, DownLeftIconRegular as DownLeftIconRegularClassic, DownLeftIconSolid as DownLeftIconSolidClassic, DownLeftIconThin as DownLeftIconThinClassic } from "../static/classic/d.js";
import { DownLeftIconDefault as DownLeftIconDefaultDuotone, DownLeftIconLight as DownLeftIconLightDuotone, DownLeftIconRegular as DownLeftIconRegularDuotone, DownLeftIconThin as DownLeftIconThinDuotone } from "../static/duotone/d.js";
import { DownLeftIconLight as DownLeftIconLightSharp, DownLeftIconRegular as DownLeftIconRegularSharp, DownLeftIconSolid as DownLeftIconSolidSharp, DownLeftIconThin as DownLeftIconThinSharp } from "../static/sharp/d.js";
import { DownLeftIconLight as DownLeftIconLightSharpDuotone, DownLeftIconRegular as DownLeftIconRegularSharpDuotone, DownLeftIconSolid as DownLeftIconSolidSharpDuotone, DownLeftIconThin as DownLeftIconThinSharpDuotone } from "../static/sharp-duotone/d.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": DownLeftIconLightClassic,
    "regular": DownLeftIconRegularClassic,
    "solid": DownLeftIconSolidClassic,
    "thin": DownLeftIconThinClassic,
  },
  "duotone": {
    "default": DownLeftIconDefaultDuotone,
    "light": DownLeftIconLightDuotone,
    "regular": DownLeftIconRegularDuotone,
    "thin": DownLeftIconThinDuotone,
  },
  "sharp": {
    "light": DownLeftIconLightSharp,
    "regular": DownLeftIconRegularSharp,
    "solid": DownLeftIconSolidSharp,
    "thin": DownLeftIconThinSharp,
  },
  "sharp-duotone": {
    "light": DownLeftIconLightSharpDuotone,
    "regular": DownLeftIconRegularSharpDuotone,
    "solid": DownLeftIconSolidSharpDuotone,
    "thin": DownLeftIconThinSharpDuotone,
  },
};

export const DownLeftIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
