import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CameraPolaroidIconLight as CameraPolaroidIconLightClassic, CameraPolaroidIconRegular as CameraPolaroidIconRegularClassic, CameraPolaroidIconSolid as CameraPolaroidIconSolidClassic, CameraPolaroidIconThin as CameraPolaroidIconThinClassic } from "../static/classic/c.js";
import { CameraPolaroidIconDefault as CameraPolaroidIconDefaultDuotone, CameraPolaroidIconLight as CameraPolaroidIconLightDuotone, CameraPolaroidIconRegular as CameraPolaroidIconRegularDuotone, CameraPolaroidIconThin as CameraPolaroidIconThinDuotone } from "../static/duotone/c.js";
import { CameraPolaroidIconLight as CameraPolaroidIconLightSharp, CameraPolaroidIconRegular as CameraPolaroidIconRegularSharp, CameraPolaroidIconSolid as CameraPolaroidIconSolidSharp, CameraPolaroidIconThin as CameraPolaroidIconThinSharp } from "../static/sharp/c.js";
import { CameraPolaroidIconLight as CameraPolaroidIconLightSharpDuotone, CameraPolaroidIconRegular as CameraPolaroidIconRegularSharpDuotone, CameraPolaroidIconSolid as CameraPolaroidIconSolidSharpDuotone, CameraPolaroidIconThin as CameraPolaroidIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CameraPolaroidIconLightClassic,
    "regular": CameraPolaroidIconRegularClassic,
    "solid": CameraPolaroidIconSolidClassic,
    "thin": CameraPolaroidIconThinClassic,
  },
  "duotone": {
    "default": CameraPolaroidIconDefaultDuotone,
    "light": CameraPolaroidIconLightDuotone,
    "regular": CameraPolaroidIconRegularDuotone,
    "thin": CameraPolaroidIconThinDuotone,
  },
  "sharp": {
    "light": CameraPolaroidIconLightSharp,
    "regular": CameraPolaroidIconRegularSharp,
    "solid": CameraPolaroidIconSolidSharp,
    "thin": CameraPolaroidIconThinSharp,
  },
  "sharp-duotone": {
    "light": CameraPolaroidIconLightSharpDuotone,
    "regular": CameraPolaroidIconRegularSharpDuotone,
    "solid": CameraPolaroidIconSolidSharpDuotone,
    "thin": CameraPolaroidIconThinSharpDuotone,
  },
};

export const CameraPolaroidIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
