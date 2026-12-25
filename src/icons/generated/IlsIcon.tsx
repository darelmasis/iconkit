import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { IlsIconLight as IlsIconLightClassic, IlsIconRegular as IlsIconRegularClassic, IlsIconSolid as IlsIconSolidClassic, IlsIconThin as IlsIconThinClassic } from "../static/classic/i.js";
import { IlsIconDefault as IlsIconDefaultDuotone, IlsIconLight as IlsIconLightDuotone, IlsIconRegular as IlsIconRegularDuotone, IlsIconThin as IlsIconThinDuotone } from "../static/duotone/i.js";
import { IlsIconLight as IlsIconLightSharp, IlsIconRegular as IlsIconRegularSharp, IlsIconSolid as IlsIconSolidSharp, IlsIconThin as IlsIconThinSharp } from "../static/sharp/i.js";
import { IlsIconLight as IlsIconLightSharpDuotone, IlsIconRegular as IlsIconRegularSharpDuotone, IlsIconSolid as IlsIconSolidSharpDuotone, IlsIconThin as IlsIconThinSharpDuotone } from "../static/sharp-duotone/i.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": IlsIconLightClassic,
    "regular": IlsIconRegularClassic,
    "solid": IlsIconSolidClassic,
    "thin": IlsIconThinClassic,
  },
  "duotone": {
    "default": IlsIconDefaultDuotone,
    "light": IlsIconLightDuotone,
    "regular": IlsIconRegularDuotone,
    "thin": IlsIconThinDuotone,
  },
  "sharp": {
    "light": IlsIconLightSharp,
    "regular": IlsIconRegularSharp,
    "solid": IlsIconSolidSharp,
    "thin": IlsIconThinSharp,
  },
  "sharp-duotone": {
    "light": IlsIconLightSharpDuotone,
    "regular": IlsIconRegularSharpDuotone,
    "solid": IlsIconSolidSharpDuotone,
    "thin": IlsIconThinSharpDuotone,
  },
};

export const IlsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
