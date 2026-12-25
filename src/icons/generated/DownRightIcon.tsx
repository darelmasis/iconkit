import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { DownRightIconLight as DownRightIconLightClassic, DownRightIconRegular as DownRightIconRegularClassic, DownRightIconSolid as DownRightIconSolidClassic, DownRightIconThin as DownRightIconThinClassic } from "../static/classic/d.js";
import { DownRightIconDefault as DownRightIconDefaultDuotone, DownRightIconLight as DownRightIconLightDuotone, DownRightIconRegular as DownRightIconRegularDuotone, DownRightIconThin as DownRightIconThinDuotone } from "../static/duotone/d.js";
import { DownRightIconLight as DownRightIconLightSharp, DownRightIconRegular as DownRightIconRegularSharp, DownRightIconSolid as DownRightIconSolidSharp, DownRightIconThin as DownRightIconThinSharp } from "../static/sharp/d.js";
import { DownRightIconLight as DownRightIconLightSharpDuotone, DownRightIconRegular as DownRightIconRegularSharpDuotone, DownRightIconSolid as DownRightIconSolidSharpDuotone, DownRightIconThin as DownRightIconThinSharpDuotone } from "../static/sharp-duotone/d.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": DownRightIconLightClassic,
    "regular": DownRightIconRegularClassic,
    "solid": DownRightIconSolidClassic,
    "thin": DownRightIconThinClassic,
  },
  "duotone": {
    "default": DownRightIconDefaultDuotone,
    "light": DownRightIconLightDuotone,
    "regular": DownRightIconRegularDuotone,
    "thin": DownRightIconThinDuotone,
  },
  "sharp": {
    "light": DownRightIconLightSharp,
    "regular": DownRightIconRegularSharp,
    "solid": DownRightIconSolidSharp,
    "thin": DownRightIconThinSharp,
  },
  "sharp-duotone": {
    "light": DownRightIconLightSharpDuotone,
    "regular": DownRightIconRegularSharpDuotone,
    "solid": DownRightIconSolidSharpDuotone,
    "thin": DownRightIconThinSharpDuotone,
  },
};

export const DownRightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
