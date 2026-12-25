import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { JarWheatIconLight as JarWheatIconLightClassic, JarWheatIconRegular as JarWheatIconRegularClassic, JarWheatIconSolid as JarWheatIconSolidClassic, JarWheatIconThin as JarWheatIconThinClassic } from "../static/classic/j.js";
import { JarWheatIconDefault as JarWheatIconDefaultDuotone, JarWheatIconLight as JarWheatIconLightDuotone, JarWheatIconRegular as JarWheatIconRegularDuotone, JarWheatIconThin as JarWheatIconThinDuotone } from "../static/duotone/j.js";
import { JarWheatIconLight as JarWheatIconLightSharp, JarWheatIconRegular as JarWheatIconRegularSharp, JarWheatIconSolid as JarWheatIconSolidSharp, JarWheatIconThin as JarWheatIconThinSharp } from "../static/sharp/j.js";
import { JarWheatIconLight as JarWheatIconLightSharpDuotone, JarWheatIconRegular as JarWheatIconRegularSharpDuotone, JarWheatIconSolid as JarWheatIconSolidSharpDuotone, JarWheatIconThin as JarWheatIconThinSharpDuotone } from "../static/sharp-duotone/j.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": JarWheatIconLightClassic,
    "regular": JarWheatIconRegularClassic,
    "solid": JarWheatIconSolidClassic,
    "thin": JarWheatIconThinClassic,
  },
  "duotone": {
    "default": JarWheatIconDefaultDuotone,
    "light": JarWheatIconLightDuotone,
    "regular": JarWheatIconRegularDuotone,
    "thin": JarWheatIconThinDuotone,
  },
  "sharp": {
    "light": JarWheatIconLightSharp,
    "regular": JarWheatIconRegularSharp,
    "solid": JarWheatIconSolidSharp,
    "thin": JarWheatIconThinSharp,
  },
  "sharp-duotone": {
    "light": JarWheatIconLightSharpDuotone,
    "regular": JarWheatIconRegularSharpDuotone,
    "solid": JarWheatIconSolidSharpDuotone,
    "thin": JarWheatIconThinSharpDuotone,
  },
};

export const JarWheatIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
