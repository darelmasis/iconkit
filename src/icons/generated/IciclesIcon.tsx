import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { IciclesIconLight as IciclesIconLightClassic, IciclesIconRegular as IciclesIconRegularClassic, IciclesIconSolid as IciclesIconSolidClassic, IciclesIconThin as IciclesIconThinClassic } from "../static/classic/i.js";
import { IciclesIconDefault as IciclesIconDefaultDuotone, IciclesIconLight as IciclesIconLightDuotone, IciclesIconRegular as IciclesIconRegularDuotone, IciclesIconThin as IciclesIconThinDuotone } from "../static/duotone/i.js";
import { IciclesIconLight as IciclesIconLightSharp, IciclesIconRegular as IciclesIconRegularSharp, IciclesIconSolid as IciclesIconSolidSharp, IciclesIconThin as IciclesIconThinSharp } from "../static/sharp/i.js";
import { IciclesIconLight as IciclesIconLightSharpDuotone, IciclesIconRegular as IciclesIconRegularSharpDuotone, IciclesIconSolid as IciclesIconSolidSharpDuotone, IciclesIconThin as IciclesIconThinSharpDuotone } from "../static/sharp-duotone/i.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": IciclesIconLightClassic,
    "regular": IciclesIconRegularClassic,
    "solid": IciclesIconSolidClassic,
    "thin": IciclesIconThinClassic,
  },
  "duotone": {
    "default": IciclesIconDefaultDuotone,
    "light": IciclesIconLightDuotone,
    "regular": IciclesIconRegularDuotone,
    "thin": IciclesIconThinDuotone,
  },
  "sharp": {
    "light": IciclesIconLightSharp,
    "regular": IciclesIconRegularSharp,
    "solid": IciclesIconSolidSharp,
    "thin": IciclesIconThinSharp,
  },
  "sharp-duotone": {
    "light": IciclesIconLightSharpDuotone,
    "regular": IciclesIconRegularSharpDuotone,
    "solid": IciclesIconSolidSharpDuotone,
    "thin": IciclesIconThinSharpDuotone,
  },
};

export const IciclesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
