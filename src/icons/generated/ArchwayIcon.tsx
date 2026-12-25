import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ArchwayIconLight as ArchwayIconLightClassic, ArchwayIconRegular as ArchwayIconRegularClassic, ArchwayIconSolid as ArchwayIconSolidClassic, ArchwayIconThin as ArchwayIconThinClassic } from "../static/classic/a.js";
import { ArchwayIconDefault as ArchwayIconDefaultDuotone, ArchwayIconLight as ArchwayIconLightDuotone, ArchwayIconRegular as ArchwayIconRegularDuotone, ArchwayIconThin as ArchwayIconThinDuotone } from "../static/duotone/a.js";
import { ArchwayIconLight as ArchwayIconLightSharp, ArchwayIconRegular as ArchwayIconRegularSharp, ArchwayIconSolid as ArchwayIconSolidSharp, ArchwayIconThin as ArchwayIconThinSharp } from "../static/sharp/a.js";
import { ArchwayIconLight as ArchwayIconLightSharpDuotone, ArchwayIconRegular as ArchwayIconRegularSharpDuotone, ArchwayIconSolid as ArchwayIconSolidSharpDuotone, ArchwayIconThin as ArchwayIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ArchwayIconLightClassic,
    "regular": ArchwayIconRegularClassic,
    "solid": ArchwayIconSolidClassic,
    "thin": ArchwayIconThinClassic,
  },
  "duotone": {
    "default": ArchwayIconDefaultDuotone,
    "light": ArchwayIconLightDuotone,
    "regular": ArchwayIconRegularDuotone,
    "thin": ArchwayIconThinDuotone,
  },
  "sharp": {
    "light": ArchwayIconLightSharp,
    "regular": ArchwayIconRegularSharp,
    "solid": ArchwayIconSolidSharp,
    "thin": ArchwayIconThinSharp,
  },
  "sharp-duotone": {
    "light": ArchwayIconLightSharpDuotone,
    "regular": ArchwayIconRegularSharpDuotone,
    "solid": ArchwayIconSolidSharpDuotone,
    "thin": ArchwayIconThinSharpDuotone,
  },
};

export const ArchwayIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
