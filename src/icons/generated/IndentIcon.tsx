import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { IndentIconLight as IndentIconLightClassic, IndentIconRegular as IndentIconRegularClassic, IndentIconSolid as IndentIconSolidClassic, IndentIconThin as IndentIconThinClassic } from "../static/classic/i.js";
import { IndentIconDefault as IndentIconDefaultDuotone, IndentIconLight as IndentIconLightDuotone, IndentIconRegular as IndentIconRegularDuotone, IndentIconThin as IndentIconThinDuotone } from "../static/duotone/i.js";
import { IndentIconLight as IndentIconLightSharp, IndentIconRegular as IndentIconRegularSharp, IndentIconSolid as IndentIconSolidSharp, IndentIconThin as IndentIconThinSharp } from "../static/sharp/i.js";
import { IndentIconLight as IndentIconLightSharpDuotone, IndentIconRegular as IndentIconRegularSharpDuotone, IndentIconSolid as IndentIconSolidSharpDuotone, IndentIconThin as IndentIconThinSharpDuotone } from "../static/sharp-duotone/i.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": IndentIconLightClassic,
    "regular": IndentIconRegularClassic,
    "solid": IndentIconSolidClassic,
    "thin": IndentIconThinClassic,
  },
  "duotone": {
    "default": IndentIconDefaultDuotone,
    "light": IndentIconLightDuotone,
    "regular": IndentIconRegularDuotone,
    "thin": IndentIconThinDuotone,
  },
  "sharp": {
    "light": IndentIconLightSharp,
    "regular": IndentIconRegularSharp,
    "solid": IndentIconSolidSharp,
    "thin": IndentIconThinSharp,
  },
  "sharp-duotone": {
    "light": IndentIconLightSharpDuotone,
    "regular": IndentIconRegularSharpDuotone,
    "solid": IndentIconSolidSharpDuotone,
    "thin": IndentIconThinSharpDuotone,
  },
};

export const IndentIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
