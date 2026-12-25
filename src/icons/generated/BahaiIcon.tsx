import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BahaiIconLight as BahaiIconLightClassic, BahaiIconRegular as BahaiIconRegularClassic, BahaiIconSolid as BahaiIconSolidClassic, BahaiIconThin as BahaiIconThinClassic } from "../static/classic/b.js";
import { BahaiIconDefault as BahaiIconDefaultDuotone, BahaiIconLight as BahaiIconLightDuotone, BahaiIconRegular as BahaiIconRegularDuotone, BahaiIconThin as BahaiIconThinDuotone } from "../static/duotone/b.js";
import { BahaiIconLight as BahaiIconLightSharp, BahaiIconRegular as BahaiIconRegularSharp, BahaiIconSolid as BahaiIconSolidSharp, BahaiIconThin as BahaiIconThinSharp } from "../static/sharp/b.js";
import { BahaiIconLight as BahaiIconLightSharpDuotone, BahaiIconRegular as BahaiIconRegularSharpDuotone, BahaiIconSolid as BahaiIconSolidSharpDuotone, BahaiIconThin as BahaiIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BahaiIconLightClassic,
    "regular": BahaiIconRegularClassic,
    "solid": BahaiIconSolidClassic,
    "thin": BahaiIconThinClassic,
  },
  "duotone": {
    "default": BahaiIconDefaultDuotone,
    "light": BahaiIconLightDuotone,
    "regular": BahaiIconRegularDuotone,
    "thin": BahaiIconThinDuotone,
  },
  "sharp": {
    "light": BahaiIconLightSharp,
    "regular": BahaiIconRegularSharp,
    "solid": BahaiIconSolidSharp,
    "thin": BahaiIconThinSharp,
  },
  "sharp-duotone": {
    "light": BahaiIconLightSharpDuotone,
    "regular": BahaiIconRegularSharpDuotone,
    "solid": BahaiIconSolidSharpDuotone,
    "thin": BahaiIconThinSharpDuotone,
  },
};

export const BahaiIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
