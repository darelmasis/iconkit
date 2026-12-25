import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TypewriterIconLight as TypewriterIconLightClassic, TypewriterIconRegular as TypewriterIconRegularClassic, TypewriterIconSolid as TypewriterIconSolidClassic, TypewriterIconThin as TypewriterIconThinClassic } from "../static/classic/t.js";
import { TypewriterIconDefault as TypewriterIconDefaultDuotone, TypewriterIconLight as TypewriterIconLightDuotone, TypewriterIconRegular as TypewriterIconRegularDuotone, TypewriterIconThin as TypewriterIconThinDuotone } from "../static/duotone/t.js";
import { TypewriterIconLight as TypewriterIconLightSharp, TypewriterIconRegular as TypewriterIconRegularSharp, TypewriterIconSolid as TypewriterIconSolidSharp, TypewriterIconThin as TypewriterIconThinSharp } from "../static/sharp/t.js";
import { TypewriterIconLight as TypewriterIconLightSharpDuotone, TypewriterIconRegular as TypewriterIconRegularSharpDuotone, TypewriterIconSolid as TypewriterIconSolidSharpDuotone, TypewriterIconThin as TypewriterIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TypewriterIconLightClassic,
    "regular": TypewriterIconRegularClassic,
    "solid": TypewriterIconSolidClassic,
    "thin": TypewriterIconThinClassic,
  },
  "duotone": {
    "default": TypewriterIconDefaultDuotone,
    "light": TypewriterIconLightDuotone,
    "regular": TypewriterIconRegularDuotone,
    "thin": TypewriterIconThinDuotone,
  },
  "sharp": {
    "light": TypewriterIconLightSharp,
    "regular": TypewriterIconRegularSharp,
    "solid": TypewriterIconSolidSharp,
    "thin": TypewriterIconThinSharp,
  },
  "sharp-duotone": {
    "light": TypewriterIconLightSharpDuotone,
    "regular": TypewriterIconRegularSharpDuotone,
    "solid": TypewriterIconSolidSharpDuotone,
    "thin": TypewriterIconThinSharpDuotone,
  },
};

export const TypewriterIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
