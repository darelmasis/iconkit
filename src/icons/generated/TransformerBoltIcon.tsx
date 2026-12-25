import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TransformerBoltIconLight as TransformerBoltIconLightClassic, TransformerBoltIconRegular as TransformerBoltIconRegularClassic, TransformerBoltIconSolid as TransformerBoltIconSolidClassic, TransformerBoltIconThin as TransformerBoltIconThinClassic } from "../static/classic/t.js";
import { TransformerBoltIconDefault as TransformerBoltIconDefaultDuotone, TransformerBoltIconLight as TransformerBoltIconLightDuotone, TransformerBoltIconRegular as TransformerBoltIconRegularDuotone, TransformerBoltIconThin as TransformerBoltIconThinDuotone } from "../static/duotone/t.js";
import { TransformerBoltIconLight as TransformerBoltIconLightSharp, TransformerBoltIconRegular as TransformerBoltIconRegularSharp, TransformerBoltIconSolid as TransformerBoltIconSolidSharp, TransformerBoltIconThin as TransformerBoltIconThinSharp } from "../static/sharp/t.js";
import { TransformerBoltIconLight as TransformerBoltIconLightSharpDuotone, TransformerBoltIconRegular as TransformerBoltIconRegularSharpDuotone, TransformerBoltIconSolid as TransformerBoltIconSolidSharpDuotone, TransformerBoltIconThin as TransformerBoltIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TransformerBoltIconLightClassic,
    "regular": TransformerBoltIconRegularClassic,
    "solid": TransformerBoltIconSolidClassic,
    "thin": TransformerBoltIconThinClassic,
  },
  "duotone": {
    "default": TransformerBoltIconDefaultDuotone,
    "light": TransformerBoltIconLightDuotone,
    "regular": TransformerBoltIconRegularDuotone,
    "thin": TransformerBoltIconThinDuotone,
  },
  "sharp": {
    "light": TransformerBoltIconLightSharp,
    "regular": TransformerBoltIconRegularSharp,
    "solid": TransformerBoltIconSolidSharp,
    "thin": TransformerBoltIconThinSharp,
  },
  "sharp-duotone": {
    "light": TransformerBoltIconLightSharpDuotone,
    "regular": TransformerBoltIconRegularSharpDuotone,
    "solid": TransformerBoltIconSolidSharpDuotone,
    "thin": TransformerBoltIconThinSharpDuotone,
  },
};

export const TransformerBoltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
