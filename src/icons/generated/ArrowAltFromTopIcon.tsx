import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ArrowAltFromTopIconLight as ArrowAltFromTopIconLightClassic, ArrowAltFromTopIconRegular as ArrowAltFromTopIconRegularClassic, ArrowAltFromTopIconSolid as ArrowAltFromTopIconSolidClassic, ArrowAltFromTopIconThin as ArrowAltFromTopIconThinClassic } from "../static/classic/a.js";
import { ArrowAltFromTopIconDefault as ArrowAltFromTopIconDefaultDuotone, ArrowAltFromTopIconLight as ArrowAltFromTopIconLightDuotone, ArrowAltFromTopIconRegular as ArrowAltFromTopIconRegularDuotone, ArrowAltFromTopIconThin as ArrowAltFromTopIconThinDuotone } from "../static/duotone/a.js";
import { ArrowAltFromTopIconLight as ArrowAltFromTopIconLightSharp, ArrowAltFromTopIconRegular as ArrowAltFromTopIconRegularSharp, ArrowAltFromTopIconSolid as ArrowAltFromTopIconSolidSharp, ArrowAltFromTopIconThin as ArrowAltFromTopIconThinSharp } from "../static/sharp/a.js";
import { ArrowAltFromTopIconLight as ArrowAltFromTopIconLightSharpDuotone, ArrowAltFromTopIconRegular as ArrowAltFromTopIconRegularSharpDuotone, ArrowAltFromTopIconSolid as ArrowAltFromTopIconSolidSharpDuotone, ArrowAltFromTopIconThin as ArrowAltFromTopIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ArrowAltFromTopIconLightClassic,
    "regular": ArrowAltFromTopIconRegularClassic,
    "solid": ArrowAltFromTopIconSolidClassic,
    "thin": ArrowAltFromTopIconThinClassic,
  },
  "duotone": {
    "default": ArrowAltFromTopIconDefaultDuotone,
    "light": ArrowAltFromTopIconLightDuotone,
    "regular": ArrowAltFromTopIconRegularDuotone,
    "thin": ArrowAltFromTopIconThinDuotone,
  },
  "sharp": {
    "light": ArrowAltFromTopIconLightSharp,
    "regular": ArrowAltFromTopIconRegularSharp,
    "solid": ArrowAltFromTopIconSolidSharp,
    "thin": ArrowAltFromTopIconThinSharp,
  },
  "sharp-duotone": {
    "light": ArrowAltFromTopIconLightSharpDuotone,
    "regular": ArrowAltFromTopIconRegularSharpDuotone,
    "solid": ArrowAltFromTopIconSolidSharpDuotone,
    "thin": ArrowAltFromTopIconThinSharpDuotone,
  },
};

export const ArrowAltFromTopIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
