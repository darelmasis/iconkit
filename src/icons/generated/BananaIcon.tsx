import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BananaIconLight as BananaIconLightClassic, BananaIconRegular as BananaIconRegularClassic, BananaIconSolid as BananaIconSolidClassic, BananaIconThin as BananaIconThinClassic } from "../static/classic/b.js";
import { BananaIconDefault as BananaIconDefaultDuotone, BananaIconLight as BananaIconLightDuotone, BananaIconRegular as BananaIconRegularDuotone, BananaIconThin as BananaIconThinDuotone } from "../static/duotone/b.js";
import { BananaIconLight as BananaIconLightSharp, BananaIconRegular as BananaIconRegularSharp, BananaIconSolid as BananaIconSolidSharp, BananaIconThin as BananaIconThinSharp } from "../static/sharp/b.js";
import { BananaIconLight as BananaIconLightSharpDuotone, BananaIconRegular as BananaIconRegularSharpDuotone, BananaIconSolid as BananaIconSolidSharpDuotone, BananaIconThin as BananaIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BananaIconLightClassic,
    "regular": BananaIconRegularClassic,
    "solid": BananaIconSolidClassic,
    "thin": BananaIconThinClassic,
  },
  "duotone": {
    "default": BananaIconDefaultDuotone,
    "light": BananaIconLightDuotone,
    "regular": BananaIconRegularDuotone,
    "thin": BananaIconThinDuotone,
  },
  "sharp": {
    "light": BananaIconLightSharp,
    "regular": BananaIconRegularSharp,
    "solid": BananaIconSolidSharp,
    "thin": BananaIconThinSharp,
  },
  "sharp-duotone": {
    "light": BananaIconLightSharpDuotone,
    "regular": BananaIconRegularSharpDuotone,
    "solid": BananaIconSolidSharpDuotone,
    "thin": BananaIconThinSharpDuotone,
  },
};

export const BananaIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
