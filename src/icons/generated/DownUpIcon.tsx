import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { DownUpIconLight as DownUpIconLightClassic, DownUpIconRegular as DownUpIconRegularClassic, DownUpIconSolid as DownUpIconSolidClassic, DownUpIconThin as DownUpIconThinClassic } from "../static/classic/d.js";
import { DownUpIconDefault as DownUpIconDefaultDuotone, DownUpIconLight as DownUpIconLightDuotone, DownUpIconRegular as DownUpIconRegularDuotone, DownUpIconThin as DownUpIconThinDuotone } from "../static/duotone/d.js";
import { DownUpIconLight as DownUpIconLightSharp, DownUpIconRegular as DownUpIconRegularSharp, DownUpIconSolid as DownUpIconSolidSharp, DownUpIconThin as DownUpIconThinSharp } from "../static/sharp/d.js";
import { DownUpIconLight as DownUpIconLightSharpDuotone, DownUpIconRegular as DownUpIconRegularSharpDuotone, DownUpIconSolid as DownUpIconSolidSharpDuotone, DownUpIconThin as DownUpIconThinSharpDuotone } from "../static/sharp-duotone/d.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": DownUpIconLightClassic,
    "regular": DownUpIconRegularClassic,
    "solid": DownUpIconSolidClassic,
    "thin": DownUpIconThinClassic,
  },
  "duotone": {
    "default": DownUpIconDefaultDuotone,
    "light": DownUpIconLightDuotone,
    "regular": DownUpIconRegularDuotone,
    "thin": DownUpIconThinDuotone,
  },
  "sharp": {
    "light": DownUpIconLightSharp,
    "regular": DownUpIconRegularSharp,
    "solid": DownUpIconSolidSharp,
    "thin": DownUpIconThinSharp,
  },
  "sharp-duotone": {
    "light": DownUpIconLightSharpDuotone,
    "regular": DownUpIconRegularSharpDuotone,
    "solid": DownUpIconSolidSharpDuotone,
    "thin": DownUpIconThinSharpDuotone,
  },
};

export const DownUpIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
