import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SquareSterlingIconLight as SquareSterlingIconLightClassic, SquareSterlingIconRegular as SquareSterlingIconRegularClassic, SquareSterlingIconSolid as SquareSterlingIconSolidClassic, SquareSterlingIconThin as SquareSterlingIconThinClassic } from "../static/classic/s.js";
import { SquareSterlingIconDefault as SquareSterlingIconDefaultDuotone, SquareSterlingIconLight as SquareSterlingIconLightDuotone, SquareSterlingIconRegular as SquareSterlingIconRegularDuotone, SquareSterlingIconThin as SquareSterlingIconThinDuotone } from "../static/duotone/s.js";
import { SquareSterlingIconLight as SquareSterlingIconLightSharp, SquareSterlingIconRegular as SquareSterlingIconRegularSharp, SquareSterlingIconSolid as SquareSterlingIconSolidSharp, SquareSterlingIconThin as SquareSterlingIconThinSharp } from "../static/sharp/s.js";
import { SquareSterlingIconLight as SquareSterlingIconLightSharpDuotone, SquareSterlingIconRegular as SquareSterlingIconRegularSharpDuotone, SquareSterlingIconSolid as SquareSterlingIconSolidSharpDuotone, SquareSterlingIconThin as SquareSterlingIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SquareSterlingIconLightClassic,
    "regular": SquareSterlingIconRegularClassic,
    "solid": SquareSterlingIconSolidClassic,
    "thin": SquareSterlingIconThinClassic,
  },
  "duotone": {
    "default": SquareSterlingIconDefaultDuotone,
    "light": SquareSterlingIconLightDuotone,
    "regular": SquareSterlingIconRegularDuotone,
    "thin": SquareSterlingIconThinDuotone,
  },
  "sharp": {
    "light": SquareSterlingIconLightSharp,
    "regular": SquareSterlingIconRegularSharp,
    "solid": SquareSterlingIconSolidSharp,
    "thin": SquareSterlingIconThinSharp,
  },
  "sharp-duotone": {
    "light": SquareSterlingIconLightSharpDuotone,
    "regular": SquareSterlingIconRegularSharpDuotone,
    "solid": SquareSterlingIconSolidSharpDuotone,
    "thin": SquareSterlingIconThinSharpDuotone,
  },
};

export const SquareSterlingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
