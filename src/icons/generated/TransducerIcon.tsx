import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TransducerIconLight as TransducerIconLightClassic, TransducerIconRegular as TransducerIconRegularClassic, TransducerIconSolid as TransducerIconSolidClassic, TransducerIconThin as TransducerIconThinClassic } from "../static/classic/t.js";
import { TransducerIconDefault as TransducerIconDefaultDuotone, TransducerIconLight as TransducerIconLightDuotone, TransducerIconRegular as TransducerIconRegularDuotone, TransducerIconThin as TransducerIconThinDuotone } from "../static/duotone/t.js";
import { TransducerIconLight as TransducerIconLightSharp, TransducerIconRegular as TransducerIconRegularSharp, TransducerIconSolid as TransducerIconSolidSharp, TransducerIconThin as TransducerIconThinSharp } from "../static/sharp/t.js";
import { TransducerIconLight as TransducerIconLightSharpDuotone, TransducerIconRegular as TransducerIconRegularSharpDuotone, TransducerIconSolid as TransducerIconSolidSharpDuotone, TransducerIconThin as TransducerIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TransducerIconLightClassic,
    "regular": TransducerIconRegularClassic,
    "solid": TransducerIconSolidClassic,
    "thin": TransducerIconThinClassic,
  },
  "duotone": {
    "default": TransducerIconDefaultDuotone,
    "light": TransducerIconLightDuotone,
    "regular": TransducerIconRegularDuotone,
    "thin": TransducerIconThinDuotone,
  },
  "sharp": {
    "light": TransducerIconLightSharp,
    "regular": TransducerIconRegularSharp,
    "solid": TransducerIconSolidSharp,
    "thin": TransducerIconThinSharp,
  },
  "sharp-duotone": {
    "light": TransducerIconLightSharpDuotone,
    "regular": TransducerIconRegularSharpDuotone,
    "solid": TransducerIconSolidSharpDuotone,
    "thin": TransducerIconThinSharpDuotone,
  },
};

export const TransducerIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
