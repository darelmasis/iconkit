import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { InputPipeIconLight as InputPipeIconLightClassic, InputPipeIconRegular as InputPipeIconRegularClassic, InputPipeIconSolid as InputPipeIconSolidClassic, InputPipeIconThin as InputPipeIconThinClassic } from "../static/classic/i.js";
import { InputPipeIconDefault as InputPipeIconDefaultDuotone, InputPipeIconLight as InputPipeIconLightDuotone, InputPipeIconRegular as InputPipeIconRegularDuotone, InputPipeIconThin as InputPipeIconThinDuotone } from "../static/duotone/i.js";
import { InputPipeIconLight as InputPipeIconLightSharp, InputPipeIconRegular as InputPipeIconRegularSharp, InputPipeIconSolid as InputPipeIconSolidSharp, InputPipeIconThin as InputPipeIconThinSharp } from "../static/sharp/i.js";
import { InputPipeIconLight as InputPipeIconLightSharpDuotone, InputPipeIconRegular as InputPipeIconRegularSharpDuotone, InputPipeIconSolid as InputPipeIconSolidSharpDuotone, InputPipeIconThin as InputPipeIconThinSharpDuotone } from "../static/sharp-duotone/i.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": InputPipeIconLightClassic,
    "regular": InputPipeIconRegularClassic,
    "solid": InputPipeIconSolidClassic,
    "thin": InputPipeIconThinClassic,
  },
  "duotone": {
    "default": InputPipeIconDefaultDuotone,
    "light": InputPipeIconLightDuotone,
    "regular": InputPipeIconRegularDuotone,
    "thin": InputPipeIconThinDuotone,
  },
  "sharp": {
    "light": InputPipeIconLightSharp,
    "regular": InputPipeIconRegularSharp,
    "solid": InputPipeIconSolidSharp,
    "thin": InputPipeIconThinSharp,
  },
  "sharp-duotone": {
    "light": InputPipeIconLightSharpDuotone,
    "regular": InputPipeIconRegularSharpDuotone,
    "solid": InputPipeIconSolidSharpDuotone,
    "thin": InputPipeIconThinSharpDuotone,
  },
};

export const InputPipeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
