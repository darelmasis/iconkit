import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BanSmokingIconLight as BanSmokingIconLightClassic, BanSmokingIconRegular as BanSmokingIconRegularClassic, BanSmokingIconSolid as BanSmokingIconSolidClassic, BanSmokingIconThin as BanSmokingIconThinClassic } from "../static/classic/b.js";
import { BanSmokingIconDefault as BanSmokingIconDefaultDuotone, BanSmokingIconLight as BanSmokingIconLightDuotone, BanSmokingIconRegular as BanSmokingIconRegularDuotone, BanSmokingIconThin as BanSmokingIconThinDuotone } from "../static/duotone/b.js";
import { BanSmokingIconLight as BanSmokingIconLightSharp, BanSmokingIconRegular as BanSmokingIconRegularSharp, BanSmokingIconSolid as BanSmokingIconSolidSharp, BanSmokingIconThin as BanSmokingIconThinSharp } from "../static/sharp/b.js";
import { BanSmokingIconLight as BanSmokingIconLightSharpDuotone, BanSmokingIconRegular as BanSmokingIconRegularSharpDuotone, BanSmokingIconSolid as BanSmokingIconSolidSharpDuotone, BanSmokingIconThin as BanSmokingIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BanSmokingIconLightClassic,
    "regular": BanSmokingIconRegularClassic,
    "solid": BanSmokingIconSolidClassic,
    "thin": BanSmokingIconThinClassic,
  },
  "duotone": {
    "default": BanSmokingIconDefaultDuotone,
    "light": BanSmokingIconLightDuotone,
    "regular": BanSmokingIconRegularDuotone,
    "thin": BanSmokingIconThinDuotone,
  },
  "sharp": {
    "light": BanSmokingIconLightSharp,
    "regular": BanSmokingIconRegularSharp,
    "solid": BanSmokingIconSolidSharp,
    "thin": BanSmokingIconThinSharp,
  },
  "sharp-duotone": {
    "light": BanSmokingIconLightSharpDuotone,
    "regular": BanSmokingIconRegularSharpDuotone,
    "solid": BanSmokingIconSolidSharpDuotone,
    "thin": BanSmokingIconThinSharpDuotone,
  },
};

export const BanSmokingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
