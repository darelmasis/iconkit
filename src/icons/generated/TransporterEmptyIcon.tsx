import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TransporterEmptyIconLight as TransporterEmptyIconLightClassic, TransporterEmptyIconRegular as TransporterEmptyIconRegularClassic, TransporterEmptyIconSolid as TransporterEmptyIconSolidClassic, TransporterEmptyIconThin as TransporterEmptyIconThinClassic } from "../static/classic/t.js";
import { TransporterEmptyIconDefault as TransporterEmptyIconDefaultDuotone, TransporterEmptyIconLight as TransporterEmptyIconLightDuotone, TransporterEmptyIconRegular as TransporterEmptyIconRegularDuotone, TransporterEmptyIconThin as TransporterEmptyIconThinDuotone } from "../static/duotone/t.js";
import { TransporterEmptyIconLight as TransporterEmptyIconLightSharp, TransporterEmptyIconRegular as TransporterEmptyIconRegularSharp, TransporterEmptyIconSolid as TransporterEmptyIconSolidSharp, TransporterEmptyIconThin as TransporterEmptyIconThinSharp } from "../static/sharp/t.js";
import { TransporterEmptyIconLight as TransporterEmptyIconLightSharpDuotone, TransporterEmptyIconRegular as TransporterEmptyIconRegularSharpDuotone, TransporterEmptyIconSolid as TransporterEmptyIconSolidSharpDuotone, TransporterEmptyIconThin as TransporterEmptyIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TransporterEmptyIconLightClassic,
    "regular": TransporterEmptyIconRegularClassic,
    "solid": TransporterEmptyIconSolidClassic,
    "thin": TransporterEmptyIconThinClassic,
  },
  "duotone": {
    "default": TransporterEmptyIconDefaultDuotone,
    "light": TransporterEmptyIconLightDuotone,
    "regular": TransporterEmptyIconRegularDuotone,
    "thin": TransporterEmptyIconThinDuotone,
  },
  "sharp": {
    "light": TransporterEmptyIconLightSharp,
    "regular": TransporterEmptyIconRegularSharp,
    "solid": TransporterEmptyIconSolidSharp,
    "thin": TransporterEmptyIconThinSharp,
  },
  "sharp-duotone": {
    "light": TransporterEmptyIconLightSharpDuotone,
    "regular": TransporterEmptyIconRegularSharpDuotone,
    "solid": TransporterEmptyIconSolidSharpDuotone,
    "thin": TransporterEmptyIconThinSharpDuotone,
  },
};

export const TransporterEmptyIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
