import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BillboardIconLight as BillboardIconLightClassic, BillboardIconRegular as BillboardIconRegularClassic, BillboardIconSolid as BillboardIconSolidClassic, BillboardIconThin as BillboardIconThinClassic } from "../static/classic/b.js";
import { BillboardIconDefault as BillboardIconDefaultDuotone, BillboardIconLight as BillboardIconLightDuotone, BillboardIconRegular as BillboardIconRegularDuotone, BillboardIconThin as BillboardIconThinDuotone } from "../static/duotone/b.js";
import { BillboardIconLight as BillboardIconLightSharp, BillboardIconRegular as BillboardIconRegularSharp, BillboardIconSolid as BillboardIconSolidSharp, BillboardIconThin as BillboardIconThinSharp } from "../static/sharp/b.js";
import { BillboardIconLight as BillboardIconLightSharpDuotone, BillboardIconRegular as BillboardIconRegularSharpDuotone, BillboardIconSolid as BillboardIconSolidSharpDuotone, BillboardIconThin as BillboardIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BillboardIconLightClassic,
    "regular": BillboardIconRegularClassic,
    "solid": BillboardIconSolidClassic,
    "thin": BillboardIconThinClassic,
  },
  "duotone": {
    "default": BillboardIconDefaultDuotone,
    "light": BillboardIconLightDuotone,
    "regular": BillboardIconRegularDuotone,
    "thin": BillboardIconThinDuotone,
  },
  "sharp": {
    "light": BillboardIconLightSharp,
    "regular": BillboardIconRegularSharp,
    "solid": BillboardIconSolidSharp,
    "thin": BillboardIconThinSharp,
  },
  "sharp-duotone": {
    "light": BillboardIconLightSharpDuotone,
    "regular": BillboardIconRegularSharpDuotone,
    "solid": BillboardIconSolidSharpDuotone,
    "thin": BillboardIconThinSharpDuotone,
  },
};

export const BillboardIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
