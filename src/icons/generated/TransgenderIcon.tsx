import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TransgenderIconLight as TransgenderIconLightClassic, TransgenderIconRegular as TransgenderIconRegularClassic, TransgenderIconSolid as TransgenderIconSolidClassic, TransgenderIconThin as TransgenderIconThinClassic } from "../static/classic/t.js";
import { TransgenderIconDefault as TransgenderIconDefaultDuotone, TransgenderIconLight as TransgenderIconLightDuotone, TransgenderIconRegular as TransgenderIconRegularDuotone, TransgenderIconThin as TransgenderIconThinDuotone } from "../static/duotone/t.js";
import { TransgenderIconLight as TransgenderIconLightSharp, TransgenderIconRegular as TransgenderIconRegularSharp, TransgenderIconSolid as TransgenderIconSolidSharp, TransgenderIconThin as TransgenderIconThinSharp } from "../static/sharp/t.js";
import { TransgenderIconLight as TransgenderIconLightSharpDuotone, TransgenderIconRegular as TransgenderIconRegularSharpDuotone, TransgenderIconSolid as TransgenderIconSolidSharpDuotone, TransgenderIconThin as TransgenderIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TransgenderIconLightClassic,
    "regular": TransgenderIconRegularClassic,
    "solid": TransgenderIconSolidClassic,
    "thin": TransgenderIconThinClassic,
  },
  "duotone": {
    "default": TransgenderIconDefaultDuotone,
    "light": TransgenderIconLightDuotone,
    "regular": TransgenderIconRegularDuotone,
    "thin": TransgenderIconThinDuotone,
  },
  "sharp": {
    "light": TransgenderIconLightSharp,
    "regular": TransgenderIconRegularSharp,
    "solid": TransgenderIconSolidSharp,
    "thin": TransgenderIconThinSharp,
  },
  "sharp-duotone": {
    "light": TransgenderIconLightSharpDuotone,
    "regular": TransgenderIconRegularSharpDuotone,
    "solid": TransgenderIconSolidSharpDuotone,
    "thin": TransgenderIconThinSharpDuotone,
  },
};

export const TransgenderIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
