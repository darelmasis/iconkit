import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { InputNumericIconLight as InputNumericIconLightClassic, InputNumericIconRegular as InputNumericIconRegularClassic, InputNumericIconSolid as InputNumericIconSolidClassic, InputNumericIconThin as InputNumericIconThinClassic } from "../static/classic/i.js";
import { InputNumericIconDefault as InputNumericIconDefaultDuotone, InputNumericIconLight as InputNumericIconLightDuotone, InputNumericIconRegular as InputNumericIconRegularDuotone, InputNumericIconThin as InputNumericIconThinDuotone } from "../static/duotone/i.js";
import { InputNumericIconLight as InputNumericIconLightSharp, InputNumericIconRegular as InputNumericIconRegularSharp, InputNumericIconSolid as InputNumericIconSolidSharp, InputNumericIconThin as InputNumericIconThinSharp } from "../static/sharp/i.js";
import { InputNumericIconLight as InputNumericIconLightSharpDuotone, InputNumericIconRegular as InputNumericIconRegularSharpDuotone, InputNumericIconSolid as InputNumericIconSolidSharpDuotone, InputNumericIconThin as InputNumericIconThinSharpDuotone } from "../static/sharp-duotone/i.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": InputNumericIconLightClassic,
    "regular": InputNumericIconRegularClassic,
    "solid": InputNumericIconSolidClassic,
    "thin": InputNumericIconThinClassic,
  },
  "duotone": {
    "default": InputNumericIconDefaultDuotone,
    "light": InputNumericIconLightDuotone,
    "regular": InputNumericIconRegularDuotone,
    "thin": InputNumericIconThinDuotone,
  },
  "sharp": {
    "light": InputNumericIconLightSharp,
    "regular": InputNumericIconRegularSharp,
    "solid": InputNumericIconSolidSharp,
    "thin": InputNumericIconThinSharp,
  },
  "sharp-duotone": {
    "light": InputNumericIconLightSharpDuotone,
    "regular": InputNumericIconRegularSharpDuotone,
    "solid": InputNumericIconSolidSharpDuotone,
    "thin": InputNumericIconThinSharpDuotone,
  },
};

export const InputNumericIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
