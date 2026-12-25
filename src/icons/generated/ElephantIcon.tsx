import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ElephantIconLight as ElephantIconLightClassic, ElephantIconRegular as ElephantIconRegularClassic, ElephantIconSolid as ElephantIconSolidClassic, ElephantIconThin as ElephantIconThinClassic } from "../static/classic/e.js";
import { ElephantIconDefault as ElephantIconDefaultDuotone, ElephantIconLight as ElephantIconLightDuotone, ElephantIconRegular as ElephantIconRegularDuotone, ElephantIconThin as ElephantIconThinDuotone } from "../static/duotone/e.js";
import { ElephantIconLight as ElephantIconLightSharp, ElephantIconRegular as ElephantIconRegularSharp, ElephantIconSolid as ElephantIconSolidSharp, ElephantIconThin as ElephantIconThinSharp } from "../static/sharp/e.js";
import { ElephantIconLight as ElephantIconLightSharpDuotone, ElephantIconRegular as ElephantIconRegularSharpDuotone, ElephantIconSolid as ElephantIconSolidSharpDuotone, ElephantIconThin as ElephantIconThinSharpDuotone } from "../static/sharp-duotone/e.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ElephantIconLightClassic,
    "regular": ElephantIconRegularClassic,
    "solid": ElephantIconSolidClassic,
    "thin": ElephantIconThinClassic,
  },
  "duotone": {
    "default": ElephantIconDefaultDuotone,
    "light": ElephantIconLightDuotone,
    "regular": ElephantIconRegularDuotone,
    "thin": ElephantIconThinDuotone,
  },
  "sharp": {
    "light": ElephantIconLightSharp,
    "regular": ElephantIconRegularSharp,
    "solid": ElephantIconSolidSharp,
    "thin": ElephantIconThinSharp,
  },
  "sharp-duotone": {
    "light": ElephantIconLightSharpDuotone,
    "regular": ElephantIconRegularSharpDuotone,
    "solid": ElephantIconSolidSharpDuotone,
    "thin": ElephantIconThinSharpDuotone,
  },
};

export const ElephantIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
