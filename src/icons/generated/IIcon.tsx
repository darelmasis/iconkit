import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { IIconLight as IIconLightClassic, IIconRegular as IIconRegularClassic, IIconSolid as IIconSolidClassic, IIconThin as IIconThinClassic } from "../static/classic/i.js";
import { IIconLight as IIconLightDuotone, IIconRegular as IIconRegularDuotone, IIconThin as IIconThinDuotone } from "../static/duotone/i.js";
import { IIconLight as IIconLightSharp, IIconRegular as IIconRegularSharp, IIconSolid as IIconSolidSharp, IIconThin as IIconThinSharp } from "../static/sharp/i.js";
import { IIconLight as IIconLightSharpDuotone, IIconRegular as IIconRegularSharpDuotone, IIconThin as IIconThinSharpDuotone } from "../static/sharp-duotone/i.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": IIconLightClassic,
    "regular": IIconRegularClassic,
    "solid": IIconSolidClassic,
    "thin": IIconThinClassic,
  },
  "duotone": {
    "light": IIconLightDuotone,
    "regular": IIconRegularDuotone,
    "thin": IIconThinDuotone,
  },
  "sharp": {
    "light": IIconLightSharp,
    "regular": IIconRegularSharp,
    "solid": IIconSolidSharp,
    "thin": IIconThinSharp,
  },
  "sharp-duotone": {
    "light": IIconLightSharpDuotone,
    "regular": IIconRegularSharpDuotone,
    "thin": IIconThinSharpDuotone,
  },
};

export const IIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
