import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { IglooIconLight as IglooIconLightClassic, IglooIconRegular as IglooIconRegularClassic, IglooIconSolid as IglooIconSolidClassic, IglooIconThin as IglooIconThinClassic } from "../static/classic/i.js";
import { IglooIconDefault as IglooIconDefaultDuotone, IglooIconLight as IglooIconLightDuotone, IglooIconRegular as IglooIconRegularDuotone, IglooIconThin as IglooIconThinDuotone } from "../static/duotone/i.js";
import { IglooIconLight as IglooIconLightSharp, IglooIconRegular as IglooIconRegularSharp, IglooIconSolid as IglooIconSolidSharp, IglooIconThin as IglooIconThinSharp } from "../static/sharp/i.js";
import { IglooIconLight as IglooIconLightSharpDuotone, IglooIconRegular as IglooIconRegularSharpDuotone, IglooIconSolid as IglooIconSolidSharpDuotone, IglooIconThin as IglooIconThinSharpDuotone } from "../static/sharp-duotone/i.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": IglooIconLightClassic,
    "regular": IglooIconRegularClassic,
    "solid": IglooIconSolidClassic,
    "thin": IglooIconThinClassic,
  },
  "duotone": {
    "default": IglooIconDefaultDuotone,
    "light": IglooIconLightDuotone,
    "regular": IglooIconRegularDuotone,
    "thin": IglooIconThinDuotone,
  },
  "sharp": {
    "light": IglooIconLightSharp,
    "regular": IglooIconRegularSharp,
    "solid": IglooIconSolidSharp,
    "thin": IglooIconThinSharp,
  },
  "sharp-duotone": {
    "light": IglooIconLightSharpDuotone,
    "regular": IglooIconRegularSharpDuotone,
    "solid": IglooIconSolidSharpDuotone,
    "thin": IglooIconThinSharpDuotone,
  },
};

export const IglooIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
